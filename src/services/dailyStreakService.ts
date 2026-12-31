// src/services/dailyStreakService.ts
// Sistema de Ofensiva Diária ("Streak") e Missão do Dia (Leitura + Quiz + Personagem do Dia)

import { BIBLICAL_PERSONAS, type BiblicalPersona } from '../data/biblicalPersonasData';

export type DailyMissionTask = 'readChapter' | 'quiz' | 'personaChat';

export interface DailyStreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  totalDaysActive: number;
  todayDate: string;
  missions: {
    readChapter: boolean;
    quiz: boolean;
    personaChat: boolean;
  };
}

const STORAGE_KEY = 'biblia_on_daily_streak_v1';

function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

function getDefaultState(today: string): DailyStreakState {
  return {
    currentStreak: 0,
    bestStreak: 0,
    lastActiveDate: null,
    totalDaysActive: 0,
    todayDate: today,
    missions: {
      readChapter: false,
      quiz: false,
      personaChat: false
    }
  };
}

export function getDailyStreakState(): DailyStreakState {
  const today = getLocalDateKey();
  if (typeof window === 'undefined') return getDefaultState(today);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState(today);

    const parsed = JSON.parse(raw) as DailyStreakState;
    const yesterday = getYesterdayDateKey();

    // Se mudou o dia, zera as missões de hoje e verifica se a ofensiva ainda está ativa
    if (parsed.todayDate !== today) {
      const stillAlive = parsed.lastActiveDate === today || parsed.lastActiveDate === yesterday;
      const updated: DailyStreakState = {
        currentStreak: stillAlive ? parsed.currentStreak : 0,
        bestStreak: parsed.bestStreak || 0,
        lastActiveDate: parsed.lastActiveDate || null,
        totalDaysActive: parsed.totalDaysActive || 0,
        todayDate: today,
        missions: {
          readChapter: false,
          quiz: false,
          personaChat: false
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    }

    return parsed;
  } catch {
    return getDefaultState(today);
  }
}

export function completeDailyMission(task: DailyMissionTask): DailyStreakState {
  const state = getDailyStreakState();
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();

  state.missions[task] = true;

  if (state.lastActiveDate !== today) {
    if (state.lastActiveDate === yesterday) {
      state.currentStreak = (state.currentStreak || 0) + 1;
    } else {
      state.currentStreak = 1;
    }
    state.totalDaysActive = (state.totalDaysActive || 0) + 1;
    state.lastActiveDate = today;
    if (state.currentStreak > state.bestStreak) {
      state.bestStreak = state.currentStreak;
    }
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('biblia-on-streak-updated', { detail: state }));
    } catch {
      // ignora erro de quota
    }
  }

  return state;
}

const DAILY_CHAPTER_SUGGESTIONS: Array<{ bookId: string; bookName: string; chapter: number; theme: string }> = [
  { bookId: 'psa', bookName: 'Salmos', chapter: 23, theme: 'Jeová é o meu Pastor' },
  { bookId: 'pro', bookName: 'Provérbios', chapter: 3, theme: 'Confia em Jeová de todo o coração' },
  { bookId: 'mat', bookName: 'Mateus', chapter: 5, theme: 'O Sermão do Monte e as bem-aventuranças' },
  { bookId: 'isa', bookName: 'Isaías', chapter: 2, theme: 'A instrução divina e o fim das guerras' },
  { bookId: 'psa', bookName: 'Salmos', chapter: 91, theme: 'Abrigo seguro no Altíssimo' },
  { bookId: 'joh', bookName: 'João', chapter: 14, theme: 'O caminho, a verdade e a vida' },
  { bookId: 'rom', bookName: 'Romanos', chapter: 8, theme: 'Nenhuma condenação e esperança viva' },
  { bookId: 'gen', bookName: 'Gênesis', chapter: 1, theme: 'A criação majestosa dos céus e da terra' },
  { bookId: 'dan', bookName: 'Daniel', chapter: 2, theme: 'O Reino que jamais será destruído' },
  { bookId: 'heb', bookName: 'Hebreus', chapter: 11, theme: 'A grande nuvem de testemunhas de fé' }
];

function getDaySeed(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getDailyPersona(): BiblicalPersona {
  const seed = getDaySeed();
  const idx = seed % BIBLICAL_PERSONAS.length;
  return BIBLICAL_PERSONAS[idx] || BIBLICAL_PERSONAS[0];
}

export function getDailyChapterSuggestion() {
  const seed = getDaySeed();
  return DAILY_CHAPTER_SUGGESTIONS[seed % DAILY_CHAPTER_SUGGESTIONS.length];
}
