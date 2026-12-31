// api/presence.ts
// Endpoint serverless na Vercel para contagem real de leitores online agora e leitores diferentes

const activeReaders = new Map<string, number>();
const ONLINE_WINDOW_MS = 45_000; // 45 segundos

let cachedUniqueReaders: number | null = null;
let cachedTotalVisits: number | null = null;
let cachedTodayVisits: number | null = null;
let cachedDayKey = '';

async function hitOrGetAbacus(key: string, shouldHit: boolean): Promise<number | null> {
  const action = shouldHit ? 'hit' : 'get';
  try {
    const res = await fetch(`https://abacus.jasoncameron.dev/${action}/biblia-on-app/${key}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number };
    return typeof data?.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const now = Date.now();
  for (const [id, lastSeen] of activeReaders.entries()) {
    if (now - lastSeen > ONLINE_WINDOW_MS) {
      activeReaders.delete(id);
    }
  }

  const query = req.query || {};
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

  const readerId = String(body.readerId || query.readerId || '').trim();
  const isNewReader = body.isNewReader === true || query.isNewReader === '1';
  const isNewSession = body.isNewSession === true || query.isNewSession === '1';
  const leaving = body.leaving === true || query.leaving === '1';

  if (readerId) {
    if (leaving) {
      activeReaders.delete(readerId);
    } else {
      activeReaders.set(readerId, now);
    }
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const todayKey = `daily-${todayStr}`;
  if (cachedDayKey !== todayKey) {
    cachedDayKey = todayKey;
    cachedTodayVisits = null;
  }

  const [uniqueVal, totalVal, todayVal] = await Promise.all([
    isNewReader || cachedUniqueReaders === null
      ? hitOrGetAbacus('unique-readers', isNewReader)
      : Promise.resolve(cachedUniqueReaders),
    isNewSession || cachedTotalVisits === null
      ? hitOrGetAbacus('total-visits', isNewSession)
      : Promise.resolve(cachedTotalVisits),
    isNewSession || cachedTodayVisits === null
      ? hitOrGetAbacus(todayKey, isNewSession)
      : Promise.resolve(cachedTodayVisits)
  ]);

  if (uniqueVal !== null) cachedUniqueReaders = uniqueVal;
  if (totalVal !== null) cachedTotalVisits = totalVal;
  if (todayVal !== null) cachedTodayVisits = todayVal;

  return res.status(200).json({
    onlineNow: Math.max(activeReaders.size, readerId && !leaving ? 1 : 0),
    uniqueReaders: cachedUniqueReaders,
    totalVisits: cachedTotalVisits,
    visitsToday: cachedTodayVisits,
    updatedAt: now
  });
}
