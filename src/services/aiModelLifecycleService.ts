// src/services/aiModelLifecycleService.ts

export interface ModelUpgradeEvent {
  provider: 'gemini' | 'groq';
  deprecatedModel: string;
  newModel: string;
  reason: string;
  timestamp: number;
}

// 1. Escada de Sucessão para Google Gemini (do mais novo/estável ao legado)
export const GEMINI_SUCCESSION_LADDER: string[] = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-flash-latest',
  'gemini-pro-latest'
];

// 2. Escada de Sucessão para Groq Cloud (Modelos chat ativos e estáveis)
export const GROQ_SUCCESSION_LADDER: string[] = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3.8-27b',
  'allam-2-7b'
];

const PREFERRED_GROQ_CHAT_PREFIXES = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3.8',
  'allam-2'
];

class AIModelLifecycleService {
  private activeGeminiModel: string;
  private activeGroqModel: string;
  private failedGroqModels: Set<string> = new Set();
  private upgradeListeners: ((event: ModelUpgradeEvent) => void)[] = [];
  private lastNotice: ModelUpgradeEvent | null = null;

  constructor() {
    let storedGemini = typeof window !== 'undefined'
      ? (localStorage.getItem('biblia_on_gemini_active_model') || GEMINI_SUCCESSION_LADDER[0])
      : GEMINI_SUCCESSION_LADDER[0];

    // Migra automaticamente modelos Gemini descontinuados salvos no navegador
    if (
      storedGemini.includes('gemini-2.0') ||
      storedGemini.includes('gemini-1.5') ||
      storedGemini === 'gemini-pro' ||
      storedGemini === 'gemini-2.5-flash'
    ) {
      storedGemini = GEMINI_SUCCESSION_LADDER[0];
      if (typeof window !== 'undefined') {
        localStorage.setItem('biblia_on_gemini_active_model', storedGemini);
      }
    }

    this.activeGeminiModel = storedGemini;

    let storedGroq = typeof window !== 'undefined'
      ? (localStorage.getItem('biblia_on_groq_active_model') || GROQ_SUCCESSION_LADDER[0])
      : GROQ_SUCCESSION_LADDER[0];

    // Migra automaticamente modelos legados/descontinuados salvos no navegador
    if (
      storedGroq.includes('llama-3.3-70b') ||
      storedGroq.includes('llama-3.1-70b') ||
      storedGroq.includes('llama-3.1-8b') ||
      storedGroq.includes('llama3-70b') ||
      storedGroq.includes('qwen/qwen3-32b') ||
      storedGroq.includes('mixtral-8x7b') ||
      storedGroq.includes('gemma-7b') ||
      storedGroq.includes('gemma2-9b')
    ) {
      storedGroq = GROQ_SUCCESSION_LADDER[0];
      if (typeof window !== 'undefined') {
        localStorage.setItem('biblia_on_groq_active_model', storedGroq);
        localStorage.setItem('biblia_on_groq_model', storedGroq);
      }
    }

    this.activeGroqModel = storedGroq;
  }

  public getActiveGeminiModel(): string {
    return this.activeGeminiModel;
  }

  public getActiveGroqModel(): string {
    return this.activeGroqModel;
  }

  public getLastNotice(): ModelUpgradeEvent | null {
    return this.lastNotice;
  }

  public onModelUpgraded(callback: (event: ModelUpgradeEvent) => void): () => void {
    this.upgradeListeners.push(callback);
    return () => {
      this.upgradeListeners = this.upgradeListeners.filter(cb => cb !== callback);
    };
  }

  private notifyUpgrade(event: ModelUpgradeEvent): void {
    this.lastNotice = event;
    if (typeof window !== 'undefined') {
      try {
        const history = JSON.parse(localStorage.getItem('biblia_on_model_upgrades') || '[]');
        history.unshift(event);
        localStorage.setItem('biblia_on_model_upgrades', JSON.stringify(history.slice(0, 20)));
      } catch (e) {
        // ignora
      }
    }
    this.upgradeListeners.forEach(cb => {
      try { cb(event); } catch (err) { console.error('Erro no listener de upgrade:', err); }
    });
  }

  /**
   * Avalia se um erro de API é indicativo de modelo descontinuado / obsoleto / não encontrado
   */
  public isDeprecationError(status: number, errorBodyText: string = ''): boolean {
    if (status === 404 || status === 410) return true;
    const lower = errorBodyText.toLowerCase();
    return (
      lower.includes('decommissioned') ||
      lower.includes('deprecated') ||
      lower.includes('no longer supported') ||
      lower.includes('not found') ||
      lower.includes('invalid model') ||
      lower.includes('has been discontinued') ||
      lower.includes('model_not_found') ||
      lower.includes('model not available')
    );
  }

  /**
   * Tenta atualizar e obter o sucessor imediato para Google Gemini
   */
  public async upgradeGeminiModel(failedModel: string, reason: string = 'Modelo descontinuado', apiKey?: string): Promise<string | null> {
    console.warn(`[AI Lifecycle] Detectada descontinuação do modelo Gemini "${failedModel}". Iniciando sucessão automática...`);

    // 1. Tenta descoberta dinâmica via API do Google se apiKey estiver disponível
    if (apiKey) {
      try {
        const discovered = await this.discoverGeminiModels(apiKey);
        if (discovered.length > 0) {
          const newest = discovered.find(m => m !== failedModel && !m.includes('vision') && !m.includes('embedding'));
          if (newest) {
            this.setGeminiModel(newest, reason, failedModel);
            return newest;
          }
        }
      } catch (err) {
        console.warn('[AI Lifecycle] Falha na descoberta remota do Gemini, usando escada de sucessão estática:', err);
      }
    }

    // 2. Fallback na Escada de Sucessão Estática
    const currentIndex = GEMINI_SUCCESSION_LADDER.indexOf(failedModel);
    let nextModel: string | undefined;

    if (currentIndex >= 0 && currentIndex < GEMINI_SUCCESSION_LADDER.length - 1) {
      nextModel = GEMINI_SUCCESSION_LADDER[currentIndex + 1];
    } else {
      nextModel = GEMINI_SUCCESSION_LADDER.find(m => m !== failedModel);
    }

    if (nextModel) {
      this.setGeminiModel(nextModel, reason, failedModel);
      return nextModel;
    }

    return null;
  }

  /**
   * Tenta atualizar e obter o sucessor imediato para Groq Cloud
   */
  public async upgradeGroqModel(failedModel: string, reason: string = 'Modelo descontinuado', apiKey?: string): Promise<string | null> {
    console.warn(`[AI Lifecycle] Detectada descontinuação do modelo Groq "${failedModel}". Iniciando sucessão automática...`);
    this.failedGroqModels.add(failedModel);

    // 1. Tenta descoberta remota dinâmica no Groq Cloud
    if (apiKey) {
      try {
        const discovered = await this.discoverGroqModels(apiKey);
        const candidates = discovered.filter(m => !this.failedGroqModels.has(m));
        if (candidates.length > 0) {
          // Prioriza modelos de chat reconhecidos na ordem de preferência
          const preferred = candidates.find(m =>
            PREFERRED_GROQ_CHAT_PREFIXES.some(prefix => m.toLowerCase().startsWith(prefix))
          );
          const newest = preferred || candidates[0];
          this.setGroqModel(newest, reason, failedModel);
          return newest;
        }
      } catch (err) {
        console.warn('[AI Lifecycle] Falha na descoberta remota do Groq, usando escada de sucessão:', err);
      }
    }

    // 2. Fallback na Escada de Sucessão Estática (pulando modelos que já falharam)
    const nextModel = GROQ_SUCCESSION_LADDER.find(m => !this.failedGroqModels.has(m));
    if (nextModel) {
      this.setGroqModel(nextModel, reason, failedModel);
      return nextModel;
    }

    return null;
  }

  private setGeminiModel(newModel: string, reason: string, oldModel: string): void {
    this.activeGeminiModel = newModel;
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_gemini_active_model', newModel);
    }
    this.notifyUpgrade({
      provider: 'gemini',
      deprecatedModel: oldModel,
      newModel,
      reason,
      timestamp: Date.now()
    });
  }

  private setGroqModel(newModel: string, reason: string, oldModel: string): void {
    this.activeGroqModel = newModel;
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_groq_active_model', newModel);
      localStorage.setItem('biblia_on_groq_model', newModel);
    }
    this.notifyUpgrade({
      provider: 'groq',
      deprecatedModel: oldModel,
      newModel,
      reason,
      timestamp: Date.now()
    });
  }

  /**
   * Consulta a API do Google para descobrir modelos atualmente ativos e suportados
   */
  public async discoverGeminiModels(apiKey: string): Promise<string[]> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey.trim()}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const models: any[] = data.models || [];
    return models
      .filter((m: any) => m.supportedGenerationMethods?.includes('generateContent'))
      .map((m: any) => m.name.replace(/^models\//, ''));
  }

  /**
   * Consulta a API da Groq para descobrir modelos ativos e não descontinuados
   */
  public async discoverGroqModels(apiKey: string): Promise<string[]> {
    const url = 'https://api.groq.com/openai/v1/models';
    const res = await fetch(url, {
      headers: { 'Authorization': `Bearer ${apiKey.trim()}` }
    });
    if (!res.ok) return [];
    const data = await res.json();
    const models: any[] = data.data || [];
    return models
      .filter((m: any) => m.active !== false)
      .map((m: any) => m.id)
      .filter((id: string) => {
        const lower = id.toLowerCase();
        return (
          !lower.includes('whisper') &&
          !lower.includes('guard') &&
          !lower.includes('orpheus') &&
          !lower.includes('vision') &&
          !lower.includes('safeguard') &&
          !lower.includes('embedding') &&
          !lower.includes('tts') &&
          !lower.includes('playai') &&
          !lower.includes('audio') &&
          !lower.includes('rerank') &&
          !lower.includes('moderation')
        );
      });
  }
}

export const aiModelLifecycleService = new AIModelLifecycleService();
