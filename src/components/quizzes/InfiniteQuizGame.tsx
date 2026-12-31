// src/components/quizzes/InfiniteQuizGame.tsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Infinity as InfinityIcon,
  Flame,
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Sparkles
} from 'lucide-react';
import {
  generateNextUnseenQuestion,
  loadSeenQuestionIds,
  saveSeenQuestionIds,
  clearSeenQuestionHistory,
  loadInfiniteQuizStats,
  saveInfiniteQuizStats,
  type InfiniteQuizQuestion,
  type InfiniteQuizStats,
  type QuizDifficulty
} from '../../services/infiniteQuizService';
import { completeDailyMission } from '../../services/dailyStreakService';

export const InfiniteQuizGame: React.FC = () => {
  const seenRef = useRef<Set<string>>(loadSeenQuestionIds());
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('misto');
  const [question, setQuestion] = useState<InfiniteQuizQuestion | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [stats, setStats] = useState<InfiniteQuizStats>(() => loadInfiniteQuizStats());
  const [seenCount, setSeenCount] = useState<number>(() => seenRef.current.size);

  const loadNext = useCallback(
    async (targetDifficulty: QuizDifficulty = difficulty) => {
      setIsLoading(true);
      setSelectedIndex(null);
      const nextQ = await generateNextUnseenQuestion(seenRef.current, targetDifficulty);
      setQuestion(nextQ);
      setIsLoading(false);
    },
    [difficulty]
  );

  const handleDifficultyChange = (nextDiff: QuizDifficulty) => {
    if (nextDiff === difficulty) return;
    setDifficulty(nextDiff);
    loadNext(nextDiff);
  };

  useEffect(() => {
    loadNext();
  }, [loadNext]);

  const handleSelectOption = (idx: number) => {
    if (selectedIndex !== null || !question) return;
    setSelectedIndex(idx);

    // Regista definitivamente como vista para nunca mais repetir
    seenRef.current.add(question.id);
    saveSeenQuestionIds(seenRef.current);
    setSeenCount(seenRef.current.size);

    const isCorrect = idx === question.correctIndex;
    const nextStreak = isCorrect ? stats.currentStreak + 1 : 0;
    const updatedStats: InfiniteQuizStats = {
      totalAnswered: stats.totalAnswered + 1,
      totalCorrect: stats.totalCorrect + (isCorrect ? 1 : 0),
      currentStreak: nextStreak,
      bestStreak: Math.max(stats.bestStreak, nextStreak)
    };
    setStats(updatedStats);
    saveInfiniteQuizStats(updatedStats);
    completeDailyMission('quiz');
  };

  const handleResetHistory = () => {
    clearSeenQuestionHistory();
    seenRef.current = new Set();
    setSeenCount(0);
    const fresh: InfiniteQuizStats = {
      totalAnswered: 0,
      totalCorrect: 0,
      currentStreak: 0,
      bestStreak: stats.bestStreak
    };
    setStats(fresh);
    saveInfiniteQuizStats(fresh);
    loadNext();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Seletor de Dificuldade */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#0B192C] border border-slate-700/80">
        {(
          [
            { id: 'misto', label: '🎲 Misto (Todos)' },
            { id: 'normal', label: '📖 Normal' },
            { id: 'dificil', label: '🔥 Difícil (Avançado)' }
          ] as { id: QuizDifficulty; label: string }[]
        ).map(item => {
          const active = difficulty === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleDifficultyChange(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? item.id === 'dificil'
                    ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-md'
                    : 'bg-[#D4AF37] text-slate-950 shadow-md'
                  : 'text-slate-300 hover:bg-slate-800/80'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Barra de Estatísticas do Modo Infinito */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-2xl bg-[#0B192C] border border-[#D4AF37]/40 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center space-x-1">
            <InfinityIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Inéditas Vistas</span>
          </div>
          <div className="text-lg font-extrabold text-[#D4AF37] mt-0.5">{seenCount}</div>
        </div>

        <div className="p-3 rounded-2xl bg-[#0B192C] border border-slate-700/80 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center space-x-1">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Sequência</span>
          </div>
          <div className="text-lg font-extrabold text-white mt-0.5">{stats.currentStreak}</div>
        </div>

        <div className="p-3 rounded-2xl bg-[#0B192C] border border-slate-700/80 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center space-x-1">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Melhor Série</span>
          </div>
          <div className="text-lg font-extrabold text-amber-300 mt-0.5">{stats.bestStreak}</div>
        </div>

        <div className="p-3 rounded-2xl bg-[#0B192C] border border-slate-700/80 text-center">
          <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center justify-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Acertos</span>
          </div>
          <div className="text-lg font-extrabold text-emerald-400 mt-0.5">
            {stats.totalCorrect}/{stats.totalAnswered}
          </div>
        </div>
      </div>

      {/* Cartão da Pergunta */}
      <div className="rounded-3xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/50 p-5 sm:p-8 shadow-xl space-y-6">
        {isLoading ? (
          <div className="py-16 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto animate-spin" />
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              A preparar desafio inédito...
            </p>
          </div>
        ) : !question ? (
          <div className="py-12 text-center space-y-4">
            <Trophy className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <h3 className="font-title text-lg font-bold text-slate-900 dark:text-white">
              Completaste todas as questões disponíveis!
            </h3>
            <button
              type="button"
              onClick={handleResetHistory}
              className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer"
            >
              Reiniciar Desafios
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/15 text-[#D4AF37] border border-[#D4AF37]/40">
                  {question.categoryLabel}
                </span>
                {question.difficulty === 'dificil' && (
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/40">
                    🔥 Nível Difícil
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                Desafio #{stats.totalAnswered + (selectedIndex === null ? 1 : 0)} • Sem Repetição
              </span>
            </div>

            <h2 className="font-title text-base sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
              {question.question}
            </h2>

            {/* Opções */}
            <div className="space-y-2.5">
              {question.options.map((opt, idx) => {
                const isAnswered = selectedIndex !== null;
                const isCorrect = idx === question.correctIndex;
                const isPicked = idx === selectedIndex;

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
                    onClick={() => handleSelectOption(idx)}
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

            {/* Explicação & Botão Próximo */}
            {selectedIndex !== null && (
              <div className="p-4 rounded-2xl bg-[#1E3E62]/40 border border-[#D4AF37]/40 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span
                    className={`text-xs font-bold ${
                      selectedIndex === question.correctIndex ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {selectedIndex === question.correctIndex
                      ? '✓ Resposta Correta!'
                      : 'Explicação Bíblica:'}
                  </span>
                  <span className="text-[11px] font-mono text-[#D4AF37] flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{question.scriptureRef}</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {question.explanation}
                </p>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleResetHistory}
                    className="text-[11px] text-slate-400 hover:text-white flex items-center space-x-1 cursor-pointer"
                    title="Limpar registo de perguntas já respondidas"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reiniciar Histórico</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => loadNext()}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 hover:opacity-95 shadow-lg cursor-pointer"
                  >
                    <span>Próximo Desafio Inédito</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
