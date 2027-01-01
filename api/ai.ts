// api/ai.ts
// Proxy serverless na Vercel para proteger as chaves de IA (Groq, Gemini e OpenRouter opcional),
// aplicar rate limit por IP e fazer cascata automática entre provedores gratuitos.

const GROQ_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b'];
const GEMINI_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
const OPENROUTER_FREE_MODELS = [
  'meta-llama/llama-3.3-70b-instruct:free',
  'google/gemma-3-27b-it:free'
];

// Rate limit simples em memória por IP (20 requisições / minuto)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const ipHits = new Map<string, number[]>();

// Cache em memória compartilhado entre usuários para perguntas idênticas (1 hora, até 100 itens)
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 100;
const responseCache = new Map<string, { text: string; provider: string; model: string; ts: number }>();

function buildCacheKey(messages: ChatMessage[], jsonMode: boolean): string | null {
  // Apenas cacheia perguntas curtas/únicas (sem histórico longo de conversa pessoal)
  if (messages.length > 2) return null;
  const userMsg = messages.filter(m => m.role === 'user').map(m => m.content).join('|');
  const norm = userMsg.toLowerCase().replace(/\s+/g, ' ').trim();
  if (!norm || norm.length > 220) return null;
  return `${jsonMode ? 'json' : 'text'}::${norm}`;
}

function getClientIp(req: any): string {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);

  // Limpeza ocasional para evitar crescimento de memória
  if (ipHits.size > 500) {
    for (const [k, v] of ipHits.entries()) {
      const fresh = v.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(k);
      else ipHits.set(k, fresh);
    }
  }
  return false;
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

async function tryGroq(
  apiKey: string,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number,
  jsonMode: boolean
): Promise<{ text: string; model: string } | null> {
  for (const model of GROQ_MODELS) {
    try {
      const payload: Record<string, any> = {
        model,
        messages,
        temperature,
        max_tokens: maxTokens
      };
      if (jsonMode) {
        payload.response_format = { type: 'json_object' };
      }

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey.trim()}`
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify(payload)
      });

      if (!res.ok) continue;
      const data = (await res.json()) as any;
      const text = data?.choices?.[0]?.message?.content;
      if (typeof text === 'string' && text.trim().length > 0) {
        return { text: text.trim(), model };
      }
    } catch {
      // Tenta próximo modelo Groq
    }
  }
  return null;
}

async function tryGemini(
  apiKey: string,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number,
  jsonMode: boolean
): Promise<{ text: string; model: string } | null> {
  const systemParts = messages
    .filter(m => m.role === 'system')
    .map(m => ({ text: m.content }));

  const contents = messages
    .filter(m => m.role !== 'system')
    .map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

  if (contents.length === 0) return null;

  for (const model of GEMINI_MODELS) {
    try {
      const generationConfig: Record<string, any> = {
        temperature,
        maxOutputTokens: maxTokens
      };
      if (jsonMode) {
        generationConfig.responseMimeType = 'application/json';
      }

      const body: Record<string, any> = { contents, generationConfig };
      if (systemParts.length > 0) {
        body.systemInstruction = { parts: systemParts };
      }

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify(body)
      });

      if (!res.ok) continue;
      const data = (await res.json()) as any;
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof text === 'string' && text.trim().length > 0) {
        return { text: text.trim(), model };
      }
    } catch {
      // Tenta próximo modelo Gemini
    }
  }
  return null;
}

async function tryOpenRouter(
  apiKey: string,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number,
  jsonMode: boolean
): Promise<{ text: string; model: string } | null> {
  for (const model of OPENROUTER_FREE_MODELS) {
    try {
      const payload: Record<string, any> = {
        model,
        messages,
        temperature,
        max_tokens: maxTokens
      };
      if (jsonMode) {
        payload.response_format = { type: 'json_object' };
      }

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey.trim()}`,
          'X-Title': 'BIBLIA ON'
        },
        signal: AbortSignal.timeout(12_000),
        body: JSON.stringify(payload)
      });

      if (!res.ok) continue;
      const data = (await res.json()) as any;
      const text = data?.choices?.[0]?.message?.content;
      if (typeof text === 'string' && text.trim().length > 0) {
        return { text: text.trim(), model };
      }
    } catch {
      // Tenta próximo modelo OpenRouter gratuito
    }
  }
  return null;
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Lê chaves prioritariamente sem prefixo VITE_ (seguras apenas no servidor)
  const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '';
  const geminiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '';
  const openRouterKey = process.env.OPENROUTER_API_KEY || '';

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      providers: {
        groq: groqKey.trim().length > 10,
        gemini: geminiKey.trim().length > 10,
        openrouter: openRouterKey.trim().length > 10
      },
      rateLimitPerMinute: RATE_LIMIT_MAX_REQUESTS
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Limite temporário atingido. Aguarde um minuto ou continue no modo offline.',
      fallbackRecommended: true
    });
  }

  let body: any = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  } catch {
    return res.status(400).json({ ok: false, error: 'JSON inválido' });
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages: ChatMessage[] = rawMessages
    .filter((m: any) => m && typeof m.content === 'string' && m.content.trim().length > 0)
    .slice(-16)
    .map((m: any) => ({
      role: m.role === 'system' || m.role === 'assistant' ? m.role : 'user',
      content: String(m.content).slice(0, 6000)
    }));

  if (messages.length === 0) {
    return res.status(400).json({ ok: false, error: 'Nenhuma mensagem fornecida' });
  }

  const temperature = typeof body.temperature === 'number'
    ? Math.max(0, Math.min(1, body.temperature))
    : 0.4;
  const maxTokens = typeof body.maxTokens === 'number'
    ? Math.max(64, Math.min(2048, Math.floor(body.maxTokens)))
    : 900;
  const jsonMode = body.responseFormat === 'json';
  const cacheKey = buildCacheKey(messages, jsonMode);

  if (cacheKey) {
    const hit = responseCache.get(cacheKey);
    if (hit && Date.now() - hit.ts < CACHE_TTL_MS) {
      return res.status(200).json({
        ok: true,
        text: hit.text,
        provider: hit.provider,
        model: hit.model,
        cached: true
      });
    }
  }

  const saveAndReturn = (provider: string, result: { text: string; model: string }) => {
    if (cacheKey) {
      responseCache.set(cacheKey, { text: result.text, provider, model: result.model, ts: Date.now() });
      if (responseCache.size > CACHE_MAX_ENTRIES) {
        const oldestKey = responseCache.keys().next().value;
        if (oldestKey) responseCache.delete(oldestKey);
      }
    }
    return res.status(200).json({
      ok: true,
      text: result.text,
      provider,
      model: result.model
    });
  };

  // Cascata automática: Groq → Gemini → OpenRouter (:free)
  if (groqKey.trim().length > 10) {
    const groqResult = await tryGroq(groqKey, messages, temperature, maxTokens, jsonMode);
    if (groqResult) {
      return saveAndReturn('groq', groqResult);
    }
  }

  if (geminiKey.trim().length > 10) {
    const geminiResult = await tryGemini(geminiKey, messages, temperature, maxTokens, jsonMode);
    if (geminiResult) {
      return saveAndReturn('gemini', geminiResult);
    }
  }

  if (openRouterKey.trim().length > 10) {
    const orResult = await tryOpenRouter(openRouterKey, messages, temperature, maxTokens, jsonMode);
    if (orResult) {
      return saveAndReturn('openrouter', orResult);
    }
  }

  return res.status(503).json({
    ok: false,
    error: 'Nenhum provedor de IA disponível no momento.',
    fallbackRecommended: true
  });
}
