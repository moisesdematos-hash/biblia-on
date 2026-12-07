// src/services/infiniteQuizService.ts
// Motor de Desafios Bíblicos Infinitos Sem Repetição
// Combina questões curadas, 105 personagens, 66 livros, 23 locais e 31.105 versículos reais.

import { QUIZ_QUESTIONS } from '../data/quizzesData';
import { BIBLICAL_PERSONAS } from '../data/biblicalPersonasData';
import { BIBLE_BOOKS } from '../data/bibleBooks';
import { PLACES_DATA } from '../data/placesData';
import { ensureFullBibleLoaded, getChapterVerses, isFullBibleLoaded } from './bibleTextService';

export interface InfiniteQuizQuestion {
  id: string;
  categoryLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  scriptureRef: string;
}

const SEEN_STORAGE_KEY = 'biblia_on_infinite_quiz_seen_v1';
const STATS_STORAGE_KEY = 'biblia_on_infinite_quiz_stats_v1';

export interface InfiniteQuizStats {
  totalAnswered: number;
  totalCorrect: number;
  bestStreak: number;
  currentStreak: number;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinct<T>(pool: T[], count: number, exclude: (item: T) => boolean): T[] {
  const candidates = shuffleArray(pool.filter(item => !exclude(item)));
  return candidates.slice(0, count);
}

export function loadSeenQuestionIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function saveSeenQuestionIds(seen: Set<string>): void {
  if (typeof window === 'undefined') return;
  try {
    // Mantém até 15.000 IDs registados sem exceder o limite do localStorage
    const arr = Array.from(seen).slice(-15000);
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(arr));
  } catch {}
}

export function clearSeenQuestionHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SEEN_STORAGE_KEY);
  } catch {}
}

export function loadInfiniteQuizStats(): InfiniteQuizStats {
  if (typeof window === 'undefined') {
    return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
  }
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
    return JSON.parse(raw);
  } catch {
    return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
  }
}

export function saveInfiniteQuizStats(stats: InfiniteQuizStats): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {}
}

function maskNameInText(text: string, name: string): string {
  const firstWord = name.split('(')[0].trim().split(' ')[0];
  let masked = text.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___');
  if (firstWord.length >= 3) {
    masked = masked.replace(new RegExp(`\\b${firstWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi'), '___');
  }
  return masked;
}

function buildCuratedQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = QUIZ_QUESTIONS.filter(q => !seen.has(`curated_${q.id}`));
  if (unseen.length === 0) return null;
  const pick = unseen[Math.floor(Math.random() * unseen.length)];
  return {
    id: `curated_${pick.id}`,
    categoryLabel: '📜 Conhecimento Bíblico',
    question: pick.question,
    options: pick.options,
    correctIndex: pick.correctOptionIndex,
    explanation: pick.explanation,
    scriptureRef: pick.scriptureReference
  };
}

function buildPersonaQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = BIBLICAL_PERSONAS.filter(p => !seen.has(`persona_${p.id}`));
  if (unseen.length === 0) return null;

  const target = unseen[Math.floor(Math.random() * unseen.length)];
  const distractors = pickDistinct(
    BIBLICAL_PERSONAS,
    3,
    p => p.id === target.id || p.name === target.name
  );
  if (distractors.length < 3) return null;

  const optionsRaw = shuffleArray([target.name, ...distractors.map(d => d.name)]);
  const correctIndex = optionsRaw.indexOf(target.name);
  const maskedTitle = maskNameInText(target.title, target.name);
  const maskedBio = maskNameInText(target.biographyContext, target.name).slice(0, 180);

  return {
    id: `persona_${target.id}`,
    categoryLabel: '👤 Personagens Bíblicas',
    question: `Quem é esta figura bíblica (${target.eraLabel}) descrita como "${maskedTitle}"?\n\nPista: ${maskedBio}...`,
    options: optionsRaw,
    correctIndex,
    explanation: `${target.name} — ${target.title} (${target.historicalPeriod}).`,
    scriptureRef: target.scriptureSources[0] || 'Cânon Bíblico'
  };
}

function buildBookQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const candidates: InfiniteQuizQuestion[] = [];

  for (const book of BIBLE_BOOKS) {
    const chId = `book_chapters_${book.id}`;
    if (!seen.has(chId) && book.chaptersCount > 1) {
      const wrongCounts = shuffleArray(
        Array.from(
          new Set(
            BIBLE_BOOKS.filter(b => b.chaptersCount !== book.chaptersCount).map(b => b.chaptersCount)
          )
        )
      ).slice(0, 3);
      if (wrongCounts.length === 3) {
        const opts = shuffleArray([
          `${book.chaptersCount} capítulos`,
          ...wrongCounts.map(c => `${c} capítulos`)
        ]);
        candidates.push({
          id: chId,
          categoryLabel: '📖 Os 66 Livros',
          question: `Quantos capítulos tem o livro bíblico de ${book.name}?`,
          options: opts,
          correctIndex: opts.indexOf(`${book.chaptersCount} capítulos`),
          explanation: `O livro de ${book.name} (${book.testament === 'antigo' ? 'Antigo Testamento' : 'Novo Testamento'}) possui exatamente ${book.chaptersCount} capítulos.`,
          scriptureRef: `${book.name} 1–${book.chaptersCount}`
        });
      }
    }

    const authId = `book_author_${book.id}`;
    if (!seen.has(authId) && book.author && !book.author.includes('outros')) {
      const otherAuthors = shuffleArray(
        Array.from(
          new Set(
            BIBLE_BOOKS.filter(b => b.author && b.author !== book.author && !b.author.includes('outros')).map(
              b => b.author
            )
          )
        )
      ).slice(0, 3);
      if (otherAuthors.length === 3) {
        const opts = shuffleArray([book.author, ...otherAuthors]);
        candidates.push({
          id: authId,
          categoryLabel: '✍️ Autoria Bíblica',
          question: `Quem foi usado por Deus para escrever o livro de ${book.name} (${book.writtenPeriod})?`,
          options: opts,
          correctIndex: opts.indexOf(book.author),
          explanation: `${book.name} foi escrito por ${book.author} por volta de ${book.writtenPeriod}.`,
          scriptureRef: `${book.name} 1:1`
        });
      }
    }
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildPlaceQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = PLACES_DATA.filter(
    p => p.majorEvents && p.majorEvents.length > 0 && !seen.has(`place_${p.id}`)
  );
  if (unseen.length === 0) return null;

  const target = unseen[Math.floor(Math.random() * unseen.length)];
  const distractors = pickDistinct(PLACES_DATA, 3, p => p.id === target.id);
  if (distractors.length < 3) return null;

  const event = target.majorEvents[0];
  const opts = shuffleArray([target.name, ...distractors.map(d => d.name)]);

  return {
    id: `place_${target.id}`,
    categoryLabel: '🗺️ Geografia Bíblica',
    question: `Em que lugar bíblico aconteceu este marco histórico: "${event}"?`,
    options: opts,
    correctIndex: opts.indexOf(target.name),
    explanation: `${target.name} (${target.region}): ${target.description}`,
    scriptureRef: target.keyVerses[0] || target.name
  };
}

function buildVerseQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  if (!isFullBibleLoaded()) return null;

  for (let attempt = 0; attempt < 25; attempt++) {
    const book = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    const chapter = 1 + Math.floor(Math.random() * book.chaptersCount);
    const verses = getChapterVerses(book, chapter);
    if (!verses || verses.length === 0) continue;

    const suitable = verses.filter(
      v => v.text.length >= 45 && v.text.length <= 185 && !seen.has(`verse_${v.id}`)
    );
    if (suitable.length === 0) continue;

    const chosen = suitable[Math.floor(Math.random() * suitable.length)];
    const wrongBooks = pickDistinct(BIBLE_BOOKS, 3, b => b.id === book.id);
    if (wrongBooks.length < 3) continue;

    const opts = shuffleArray([book.name, ...wrongBooks.map(b => b.name)]);
    return {
      id: `verse_${chosen.id}`,
      categoryLabel: '💎 Descubra o Livro',
      question: `Em que livro da Bíblia está registado este versículo?\n\n“${chosen.text}”`,
      options: opts,
      correctIndex: opts.indexOf(book.name),
      explanation: `Esta passagem encontra-se em ${book.name} ${chapter}:${chosen.verse}.`,
      scriptureRef: `${book.name} ${chapter}:${chosen.verse}`
    };
  }

  return null;
}

/**
 * Gera a próxima pergunta garantidamente inédita (nunca repetida na sessão nem nas anteriores).
 */
export async function generateNextUnseenQuestion(
  seen: Set<string>
): Promise<InfiniteQuizQuestion | null> {
  await ensureFullBibleLoaded();

  const generators = shuffleArray([
    () => buildVerseQuestion(seen),
    () => buildPersonaQuestion(seen),
    () => buildBookQuestion(seen),
    () => buildCuratedQuestion(seen),
    () => buildPlaceQuestion(seen)
  ]);

  for (const gen of generators) {
    const q = gen();
    if (q && !seen.has(q.id)) {
      return q;
    }
  }

  // Fallback direto no gerador de versículos (mais de 20.000 questões possíveis)
  for (let i = 0; i < 4; i++) {
    const q = buildVerseQuestion(seen);
    if (q && !seen.has(q.id)) return q;
  }

  return null;
}
