// src/components/quizzes/games/BookSequenceGame.tsx
import React, { useState, useCallback, useEffect } from 'react';
import {
  ListOrdered,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Trophy,
  Flame,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { BIBLE_BOOKS } from '../../../data/bibleBooks';

type BibleBook = (typeof BIBLE_BOOKS)[number];

type SequenceScope = 'todos' | 'antigo' | 'novo' | 'profetas_menores' | 'paulo';

const SCOPE_OPTIONS: { id: SequenceScope; label: string }[] = [
  { id: 'todos', label: '📚 Todos (66)' },
  { id: 'antigo', label: '📜 Antigo Testamento' },
  { id: 'novo', label: '✝️ Novo Testamento' },
  { id: 'profetas_menores', label: '🔥 Profetas Menores' },
  { id: 'paulo', label: '✉️ Cartas de Paulo' }
];

const PAUL_IDS = new Set([
  'romanos',
  '1-corintios',
  '2-corintios',
  'galatas',
  'efesios',
  'filipenses',
  'colossenses',
  '1-tessalonicenses',
  '2-tessalonicenses',
  '1-timoteo',
  '2-timoteo',
  'tito',
  'filemon',
  'hebreus'
]);

const MINOR_PROPHETS_IDS = new Set([
  'oseias',
  'joel',
  'amos',
  'obadias',
  'jonas',
  'miqueias',
  'naum',
  'habacuque',
  'sofonias',
  'ageu',
  'zacarias',
  'malaquias'
]);

function shuffleBooks(arr: BibleBook[]): BibleBook[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getPoolForScope(scope: SequenceScope): BibleBook[] {
  switch (scope) {
    case 'antigo':
      return BIBLE_BOOKS.filter(b => b.testament === 'antigo');
    case 'novo':
      return BIBLE_BOOKS.filter(b => b.testament === 'novo');
    case 'profetas_menores':
      return BIBLE_BOOKS.filter(b => MINOR_PROPHETS_IDS.has(b.id));
    case 'paulo':
      return BIBLE_BOOKS.filter(b => PAUL_IDS.has(b.id));
    default:
      return BIBLE_BOOKS;
  }
}

export const BookSequenceGame: React.FC = () => {
  const [scope, setScope] = useState<SequenceScope>('todos');
  const [poolBooks, setPoolBooks] = useState<BibleBook[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<BibleBook[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [streak, setStreak] = useState(0);

  const generateRound = useCallback(
    (targetScope: SequenceScope = scope) => {
      const pool = getPoolForScope(targetScope);
      const picked = shuffleBooks(pool).slice(0, 5);
      setPoolBooks(picked);
      setSelectedOrder([]);
      setIsChecked(false);
    },
    [scope]
  );

  useEffect(() => {
    generateRound(scope);
  }, [scope, generateRound]);

  const handleScopeChange = (nextScope: SequenceScope) => {
    if (nextScope === scope) return;
    setScope(nextScope);
  };

  const handlePickBook = (book: BibleBook) => {
    if (isChecked) return;
    if (selectedOrder.some(b => b.id === book.id)) {
      setSelectedOrder(prev => prev.filter(b => b.id !== book.id));
    } else {
      setSelectedOrder(prev => [...prev, book]);
    }
  };

  const handleVerify = () => {
    if (selectedOrder.length !== poolBooks.length || isChecked) return;
    const expected = [...poolBooks].sort((a, b) => a.order - b.order);
    const allCorrect = selectedOrder.every((book, idx) => book.id === expected[idx].id);

    setIsChecked(true);
    setRoundsPlayed(prev => prev + 1);
    if (allCorrect) {
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const expectedOrder = [...poolBooks].sort((a, b) => a.order - b.order);
  const isRoundPerfect =
    isChecked && selectedOrder.every((book, idx) => book.id === expectedOrder[idx]?.id);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Cabeçalho & Estatísticas */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#0B192C] border border-[#D4AF37]/40">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-[#1E3E62] text-[#D4AF37]">
            <ListOrdered className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-title text-base sm:text-lg font-bold text-white">
              Sequência dos Livros da Bíblia
            </h2>
            <p className="text-xs text-slate-400">
              Clica nos 5 livros pela ordem exata em que aparecem no cânon bíblico.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center space-x-1.5">
            <Trophy className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-bold text-white">
              {score}/{roundsPlayed}
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center space-x-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-bold text-orange-300">{streak}</span>
          </div>
        </div>
      </div>

      {/* Filtro de Secção Bíblica */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SCOPE_OPTIONS.map(opt => (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleScopeChange(opt.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              scope === opt.id
                ? 'bg-[#D4AF37] text-slate-950 shadow-sm'
                : 'bg-[#0B192C] text-slate-300 border border-slate-700/80 hover:border-[#D4AF37]/50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Área Principal do Jogo */}
      <div className="rounded-3xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/50 p-5 sm:p-7 shadow-xl space-y-6">
        {/* Zona 1: Ordem Selecionada pelo Jogador */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              A tua sequência (do mais antigo/anterior para o seguinte)
            </span>
            {!isChecked && selectedOrder.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedOrder([])}
                className="text-[11px] text-slate-400 hover:text-white flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Limpar</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            {Array.from({ length: 5 }).map((_, slotIdx) => {
              const placed = selectedOrder[slotIdx];
              const expected = expectedOrder[slotIdx];
              const slotCorrect = isChecked && placed && expected && placed.id === expected.id;

              return (
                <button
                  key={slotIdx}
                  type="button"
                  disabled={!placed || isChecked}
                  onClick={() => placed && handlePickBook(placed)}
                  className={`min-h-[72px] p-2.5 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center transition-all ${
                    placed
                      ? isChecked
                        ? slotCorrect
                          ? 'bg-emerald-500/15 border-emerald-500 border-solid text-emerald-300'
                          : 'bg-rose-500/15 border-rose-500 border-solid text-rose-300'
                        : 'bg-[#1E3E62] border-[#D4AF37] border-solid text-white cursor-pointer hover:opacity-90'
                      : 'bg-slate-50 dark:bg-slate-900/40 border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  <span className="text-[10px] font-mono font-bold text-[#D4AF37] mb-1">
                    {slotIdx + 1}º
                  </span>
                  {placed ? (
                    <>
                      <span className="text-xs font-bold leading-tight">{placed.name}</span>
                      {isChecked && (
                        <span className="text-[10px] font-mono mt-1 opacity-80">
                          (#{placed.order})
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-[11px] opacity-60">Escolher</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Zona 2: Livros Disponíveis para Escolher */}
        {!isChecked && (
          <div className="space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Livros sorteados ({poolBooks.length - selectedOrder.length} restantes)
            </span>
            <div className="flex flex-wrap gap-2.5">
              {poolBooks.map(book => {
                const alreadyPicked = selectedOrder.some(b => b.id === book.id);
                return (
                  <button
                    key={book.id}
                    type="button"
                    disabled={alreadyPicked}
                    onClick={() => handlePickBook(book)}
                    className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                      alreadyPicked
                        ? 'bg-slate-800/40 border-slate-800 text-slate-600 opacity-40 cursor-default'
                        : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#D4AF37] hover:bg-[#1E3E62]/50 cursor-pointer'
                    }`}
                  >
                    {book.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Botão Verificar */}
        {!isChecked && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={selectedOrder.length !== poolBooks.length}
              onClick={handleVerify}
              className={`px-6 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
                selectedOrder.length === poolBooks.length
                  ? 'bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 shadow-lg cursor-pointer hover:opacity-95'
                  : 'bg-slate-700/50 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Verificar Sequência</span>
            </button>
          </div>
        )}

        {/* Resultado e Correção */}
        {isChecked && (
          <div className="p-4 rounded-2xl bg-[#1E3E62]/40 border border-[#D4AF37]/40 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                {isRoundPerfect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-bold text-emerald-400">
                      Sequência Perfeita!
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span className="text-sm font-bold text-amber-300">
                      Quase! Eis a ordem canónica exata:
                    </span>
                  </>
                )}
              </div>
              <span className="text-[11px] font-mono text-[#D4AF37] flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Cânon de 66 Livros</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {expectedOrder.map((b, idx) => (
                <div
                  key={b.id}
                  className="px-3 py-1.5 rounded-xl bg-[#0B192C] border border-[#D4AF37]/40 text-xs text-slate-200 flex items-center space-x-1.5"
                >
                  <span className="font-mono font-bold text-[#D4AF37]">{idx + 1}.</span>
                  <span className="font-semibold">{b.name}</span>
                  <span className="text-[10px] text-slate-400">({b.order}º)</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => generateRound(scope)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 shadow-lg cursor-pointer"
              >
                <span>Nova Sequência</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
