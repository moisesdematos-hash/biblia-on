// src/services/historianAIService.ts
import { personaAIService } from './personaAIService';
import { aiModelLifecycleService } from './aiModelLifecycleService';

export interface HistorianAIRequest {
  name: string;
  title: string;
  era: string;
  origin: string;
  biography: string;
  works: string[];
  knownFacts: string[];
  userQuestion: string;
  localFallbackText: string;
  localFallbackSource?: string;
}

export interface HistorianAIResponse {
  text: string;
  sourceRef?: string;
  usedAI: boolean;
}

export async function askAncientFigureWithAI(
  req: HistorianAIRequest
): Promise<HistorianAIResponse> {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  if (!isOnline) {
    return {
      text: req.localFallbackText,
      sourceRef: req.localFallbackSource,
      usedAI: false
    };
  }

  const groqKey = personaAIService.getEffectiveApiKey('groq');
  const geminiKey = personaAIService.getEffectiveApiKey('gemini');

  if (!groqKey?.startsWith('gsk_') && !geminiKey) {
    return {
      text: req.localFallbackText,
      sourceRef: req.localFallbackSource,
      usedAI: false
    };
  }

  const systemPrompt = `Você é ${req.name} (${req.title}), figura histórica real de ${req.era} (${req.origin}).
Responda em 1ª pessoa em português claro, simples e acessível, mantendo rigor histórico absoluto.

BIOGRAFIA E OBRAS:
- ${req.biography}
- Obras / Fontes: ${req.works.join('; ')}.

FACTOS HISTÓRICOS DOCUMENTADOS (âncora obrigatória):
${req.knownFacts.map(f => `- ${f}`).join('\n')}

REGRAS ANTI-ERRO:
1. NÃO invente factos, citações ou obras que não existam.
2. NÃO fale como se tivesse vivido séculos depois da sua época (${req.era}). Se o utilizador perguntar sobre algo posterior à sua época ou não documentado, admita com honestidade histórica.
3. Responda diretamente em 1 a 2 parágrafos bem estruturados.`;

  // 1. Tenta Groq Cloud (rápido, temperatura baixa 0.25)
  if (groqKey && groqKey.startsWith('gsk_')) {
    try {
      const model = aiModelLifecycleService.getActiveGroqModel();
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey}`
        },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: req.userQuestion }
          ],
          temperature: 0.25,
          max_tokens: 550
        })
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return {
            text: content,
            sourceRef: req.localFallbackSource || req.works[0] || req.era,
            usedAI: true
          };
        }
      }
    } catch {
      // Fallback para Gemini ou motor local
    }
  }

  // 2. Tenta Google Gemini (temperatura baixa 0.25)
  if (geminiKey) {
    try {
      const model = aiModelLifecycleService.getActiveGeminiModel();
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(15000),
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemPrompt}\n\nPergunta: ${req.userQuestion}` }]
              }
            ],
            generationConfig: {
              temperature: 0.25,
              maxOutputTokens: 550
            }
          })
        }
      );

      if (res.ok) {
        const data = await res.json();
        const content = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (content) {
          return {
            text: content,
            sourceRef: req.localFallbackSource || req.works[0] || req.era,
            usedAI: true
          };
        }
      }
    } catch {
      // Fallback para motor local
    }
  }

  return {
    text: req.localFallbackText,
    sourceRef: req.localFallbackSource,
    usedAI: false
  };
}
