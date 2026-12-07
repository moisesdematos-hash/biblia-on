// src/components/quizzes/DynamicGameGenerator.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Dices,
  Trophy,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
  ArrowRight,
  Zap,
  Puzzle,
  Scale,
  ListOrdered,
  Compass
} from 'lucide-react';
import { BIBLE_BOOKS } from '../../data/bibleBooks';
import { PLACES_DATA } from '../../data/placesData';
import { ensureFullBibleLoaded, getChapterVerses, isFullBibleLoaded } from '../../services/bibleTextService';

export type GeneratedGameType =
  | 'fill_blank'
  | 'chrono_duel'
  | 'true_false'
  | 'book_order'
  | 'place_explorer';

interface GeneratedRound {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  scriptureRef: string;
}

export interface GeneratedGameSession {
  id: string;
  type: GeneratedGameType;
  title: string;
  subtitle: string;
  badge: string;
  rounds: GeneratedRound[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getGameMeta(type: GeneratedGameType) {
  switch (type) {
    case 'fill_blank':
      return {
        icon: Puzzle,
        badge: '🧩 Lacuna Sagrada',
        title: `Completa o Versículo #${Math.floor(100 + Math.random() * 899)}`,
        subtitle: 'Descobre a palavra exata que falta em 5 versículos reais da Bíblia.'
      };
    case 'chrono_duel':
      return {
        icon: Zap,
        badge: '⏳ Duelo Cronológico',
        title: `Qual Veio Primeiro? #${Math.floor(100 + Math.random() * 899)}`,
        subtitle: 'Decide rapidamente qual livro bíblico ocupa uma posição anterior no cânon ou na história.'
      };
    case 'true_false':
      return {
        icon: Scale,
        badge: '⚖️ Verdadeiro ou Falso',
        title: `Tribunal das Escrituras #${Math.floor(100 + Math.random() * 899)}`,
        subtitle: 'Julga 5 afirmações bíblicas geradas na hora: facto real ou armadilha?'
      };
    case 'book_order':
      return {
        icon: ListOrdered,
        badge: '📚 Sequência Canónica',
        title: `Navegador dos 66 Livros #${Math.floor(100 + Math.random() * 899)}`,
        subtitle: 'Acerta que livro vem imediatamente antes ou depois na ordem bíblica.'
      };
    case 'place_explorer':
      return {
        icon: Compass,
        badge: '🗺️ Expedição Bíblica',
        title: `Rota Geográfica #${Math.floor(100 + Math.random() * 899)}`,
        subtitle: 'Liga acontecimentos e regiões aos lugares sagrados corretos.'
      };
  }
}

function buildFillBlankRounds(count = 5): GeneratedRound[] {
  const rounds: GeneratedRound[] = [];
  if (!isFullBibleLoaded()) return rounds;

  const fallbackWords = ['aliança', 'misericórdia', 'justiça', 'sabedoria', 'fidelidade', 'esperança', 'perdão', 'templo', 'espírito', 'reino'];

  let tries = 0;
  while (rounds.length < count && tries < 90) {
    tries++;
    const book = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    const chapter = 1 + Math.floor(Math.random() * book.chaptersCount);
    const verses = getChapterVerses(book, chapter);
    if (!verses || verses.length === 0) continue;

    const suitable = verses.filter(v => v.text.length >= 45 && v.text.length <= 165);
    if (suitable.length === 0) continue;

    const v = suitable[Math.floor(Math.random() * suitable.length)];
    const words = v.text
      .split(/\s+/)
      .map(w => w.replace(/[.,;:!?()"“”«»]/g, ''))
      .filter(w => w.length >= 6 && /^[a-zA-ZÀ-ÿ]+$/.test(w));

    if (words.length === 0) continue;
    const targetWord = words[Math.floor(Math.random() * words.length)];
    const masked = v.text.replace(new RegExp(`\\b${targetWord}\\b`), '________');
    if (masked === v.text) continue;

    const distractors = shuffle(
      fallbackWords.filter(w => w.toLowerCase() !== targetWord.toLowerCase())
    ).slice(0, 3);
    const opts = shuffle([targetWord, ...distractors]);

    rounds.push({
      prompt: `Completa a lacuna em ${book.name} ${chapter}:${v.verse}:\n\n“${masked}”`,
      options: opts,
      correctIndex: opts.indexOf(targetWord),
      explanation: `Texto completo (${book.name} ${chapter}:${v.verse}): “${v.text}”`,
      scriptureRef: `${book.name} ${chapter}:${v.verse}`
    });
  }

  return rounds;
}

function buildChronoDuelRounds(count = 5): GeneratedRound[] {
  const rounds: GeneratedRound[] = [];
  for (let i = 0; i < count; i++) {
    const a = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    let b = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    while (b.id === a.id) {
      b = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    }

    const earlier = a.order < b.order ? a : b;
    const later = a.order < b.order ? b : a;
    const opts = shuffle([a.name, b.name]);

    rounds.push({
      prompt: `Na ordem canónica da Bíblia, qual destes dois livros aparece PRIMEIRO?`,
      options: opts,
      correctIndex: opts.indexOf(earlier.name),
      explanation: `${earlier.name} é o ${earlier.order}º livro da Bíblia (${earlier.writtenPeriod}), vindo antes de ${later.name} (${later.order}º livro).`,
      scriptureRef: `${earlier.name} vs ${later.name}`
    });
  }
  return rounds;
}

function buildTrueFalseRounds(count = 5): GeneratedRound[] {
  const rounds: GeneratedRound[] = [];
  const pool = shuffle([...BIBLE_BOOKS]);

  for (let i = 0; i < count && i < pool.length; i++) {
    const book = pool[i];
    const isTrue = Math.random() < 0.5;

    if (isTrue) {
      rounds.push({
        prompt: `Verdadeiro ou Falso?\n\n“O livro de ${book.name} pertence ao ${
          book.testament === 'antigo' ? 'Antigo' : 'Novo'
        } Testamento e tem exatamente ${book.chaptersCount} capítulos.”`,
        options: ['Verdadeiro', 'Falso'],
        correctIndex: 0,
        explanation: `Correto! ${book.name} (${book.division}) está no ${
          book.testament === 'antigo' ? 'Antigo' : 'Novo'
        } Testamento e possui ${book.chaptersCount} capítulos.`,
        scriptureRef: `${book.name} 1–${book.chaptersCount}`
      });
    } else {
      const fakeChapters = book.chaptersCount + (Math.random() < 0.5 ? 3 : -2 > -book.chaptersCount ? -2 : 4);
      rounds.push({
        prompt: `Verdadeiro ou Falso?\n\n“O livro bíblico de ${book.name} possui exatamente ${Math.max(
          1,
          fakeChapters
        )} capítulos.”`,
        options: ['Verdadeiro', 'Falso'],
        correctIndex: 1,
        explanation: `Falso! O livro de ${book.name} tem na realidade ${book.chaptersCount} capítulos (escrito por ${book.author}).`,
        scriptureRef: `${book.name} 1–${book.chaptersCount}`
      });
    }
  }
  return rounds;
}

function buildBookOrderRounds(count = 5): GeneratedRound[] {
  const rounds: GeneratedRound[] = [];
  for (let i = 0; i < count; i++) {
    const idx = 1 + Math.floor(Math.random() * (BIBLE_BOOKS.length - 2));
    const current = BIBLE_BOOKS[idx];
    const askNext = Math.random() < 0.5;
    const target = askNext ? BIBLE_BOOKS[idx + 1] : BIBLE_BOOKS[idx - 1];

    const distractors = shuffle(
      BIBLE_BOOKS.filter(b => b.id !== target.id && b.id !== current.id)
    ).slice(0, 3);
    const opts = shuffle([target.name, ...distractors.map(d => d.name)]);

    rounds.push({
      prompt: askNext
        ? `Qual livro bíblico vem IMEDIATAMENTE DEPOIS de ${current.name}?`
        : `Qual livro bíblico vem IMEDIATAMENTE ANTES de ${current.name}?`,
      options: opts,
      correctIndex: opts.indexOf(target.name),
      explanation: askNext
        ? `Depois de ${current.name} (${current.order}º) vem ${target.name} (${target.order}º).`
        : `Antes de ${current.name} (${current.order}º) vem ${target.name} (${target.order}º).`,
      scriptureRef: `${target.name} (${target.order}º livro)`
    });
  }
  return rounds;
}

function buildPlaceExplorerRounds(count = 5): GeneratedRound[] {
  const validPlaces = shuffle(PLACES_DATA.filter(p => p.majorEvents && p.majorEvents.length > 0));
  const rounds: GeneratedRound[] = [];

  for (let i = 0; i < Math.min(count, validPlaces.length); i++) {
    const place = validPlaces[i];
    const distractors = shuffle(PLACES_DATA.filter(p => p.id !== place.id)).slice(0, 3);
    const opts = shuffle([place.name, ...distractors.map(d => d.name)]);

    rounds.push({
      prompt: `Que localidade bíblica (${place.region}) ficou marcada por: “${place.majorEvents[0]}”?`,
      options: opts,
      correctIndex: opts.indexOf(place.name),
      explanation: `${place.name}: ${place.description}`,
      scriptureRef: place.keyVerses[0] || place.name
    });
  }
  return rounds;
}

export async function generateNewDynamicGame(
  previousType?: GeneratedGameType
): Promise<GeneratedGameSession> {
  await ensureFullBibleLoaded();

  const allTypes: GeneratedGameType[] = [
    'fill_blank',
    'chrono_duel',
    'true_false',
    'book_order',
    'place_explorer'
  ];
  const candidates = previousType ? allTypes.filter(t => t !== previousType) : allTypes;
  const chosenType = candidates[Math.floor(Math.random() * candidates.length)];

  let rounds: GeneratedRound[] = [];
  if (chosenType === 'fill_blank') rounds = buildFillBlankRounds(5);
  if (chosenType === 'chrono_duel') rounds = buildChronoDuelRounds(5);
  if (chosenType === 'true_false') rounds = buildTrueFalseRounds(5);
  if (chosenType === 'book_order') rounds = buildBookOrderRounds(5);
  if (chosenType === 'place_explorer') rounds = buildPlaceExplorerRounds(5);

  if (rounds.length === 0) {
    rounds = buildBookOrderRounds(5);
  }

  const meta = getGameMeta(chosenType);
  return {
    id: `gen_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type: chosenType,
    title: meta.title,
    subtitle: meta.subtitle,
    badge: meta.badge,
    rounds
  };
}

interface DynamicGameGeneratorProps {
  generationSeed: number;
  onGenerateAnother: () => void;
}

export const DynamicGameGenerator: React.FC<DynamicGameGeneratorProps> = ({
  generationSeed,
  onGenerateAnother
}) => {
  const [session, setSession] = useState<GeneratedGameSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const createGame = useCallback(async (prevType?: GeneratedGameType) => {
    setLoading(true);
    setRoundIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    const next = await generateNewDynamicGame(prevType);
    setSession(next);
    setLoading(false);
  }, []);

  useEffect(() => {
    createGame(session?.type);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generationSeed]);

  if (loading || !session) {
    return (
      <div className="max-w-3xl mx-auto rounded-3xl bg-[#0B192C] border-2 border-[#D4AF37]/50 p-12 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto animate-spin" />
        <p className="text-sm text-slate-300 font-medium">
          A criar um jogo bíblico inédito a partir das Escrituras...
        </p>
      </div>
    );
  }

  const currentRound = session.rounds[roundIndex];
  const meta = getGameMeta(session.type);
  const GameIcon = meta.icon;

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentRound.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextRound = () => {
    if (roundIndex + 1 >= session.rounds.length) {
      setFinished(true);
    } else {
      setRoundIndex(prev => prev + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Cabeçalho do Jogo Gerado */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#0B192C] border border-[#D4AF37]/40">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-[#1E3E62] text-[#D4AF37]">
            <GameIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-[#D4AF37] border border-[#D4AF37]/40">
                {session.badge}
              </span>
              <span className="text-[10px] font-mono text-emerald-400">
                Gerado na Hora
              </span>
            </div>
            <h2 className="font-title text-base sm:text-lg font-bold text-white mt-0.5">
              {session.title}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onGenerateAnother}
          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs flex items-center space-x-1.5 hover:opacity-95 shadow-md cursor-pointer"
        >
          <Dices className="w-4 h-4" />
          <span>Gerar Outro Jogo</span>
        </button>
      </div>

      {finished ? (
        <div className="rounded-3xl bg-[#0B192C] border-2 border-[#D4AF37]/60 p-8 text-center space-y-5 shadow-xl">
          <Trophy className="w-12 h-12 text-[#D4AF37] mx-auto" />
          <div className="space-y-1">
            <h3 className="font-title text-2xl font-bold text-white">
              Jogo Concluído!
            </h3>
            <p className="text-sm text-slate-300">
              Acertaste <strong className="text-[#D4AF37]">{score}</strong> de{' '}
              <strong>{session.rounds.length}</strong> rondas neste desafio gerado.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => createGame(session.type)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 shadow-lg cursor-pointer"
            >
              <Dices className="w-4 h-4" />
              <span>Gerar Novo Jogo Diferente</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRoundIndex(0);
                setSelectedOption(null);
                setScore(0);
                setFinished(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs sm:text-sm flex items-center space-x-2 hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repetir Este Jogo</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/50 p-5 sm:p-8 shadow-xl space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{session.subtitle}</span>
            <span className="font-mono font-bold text-[#D4AF37] shrink-0">
              Ronda {roundIndex + 1}/{session.rounds.length} • {score} pts
            </span>
          </div>

          <h3 className="font-title text-base sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
            {currentRound.prompt}
          </h3>

          <div className="space-y-2.5">
            {currentRound.options.map((opt, idx) => {
              const isAnswered = selectedOption !== null;
              const isCorrect = idx === currentRound.correctIndex;
              const isPicked = idx === selectedOption;

              let btnStyle =
                'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#D4AF37] hover:bg-[#1E3E62]/30';
              if (isAnswered) {
                if (isCorrect) {
                  btnStyle =
                    'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold ring-1 ring-emerald-500/50';
                } else if (isPicked) {
                  btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-300';
                } else {
                  btnStyle =
                    'bg-slate-100 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 opacity-65';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 text-xs sm:text-sm ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${btnStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-lg bg-[#1E3E62] text-[#D4AF37] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && isPicked && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="p-4 rounded-2xl bg-[#1E3E62]/40 border border-[#D4AF37]/40 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span
                  className={`text-xs font-bold ${
                    selectedOption === currentRound.correctIndex
                      ? 'text-emerald-400'
                      : 'text-amber-300'
                  }`}
                >
                  {selectedOption === currentRound.correctIndex
                    ? '✓ Acertaste!'
                    : 'Explicação:'}
                </span>
                <span className="text-[11px] font-mono text-[#D4AF37] flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{currentRound.scriptureRef}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {currentRound.explanation}
              </p>
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleNextRound}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 shadow-lg cursor-pointer"
                >
                  <span>
                    {roundIndex + 1 >= session.rounds.length
                      ? 'Ver Resultado Final'
                      : 'Próxima Ronda'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
