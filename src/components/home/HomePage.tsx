// src/components/home/HomePage.tsx
import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Users,
  ArrowRight,
  MessageSquare,
  Search,
  CheckCircle2,
  Heart,
  Crown,
  Volume2,
  ShieldCheck,
  Smartphone,
  X,
  Flame,
  BookOpen,
  Trophy
} from 'lucide-react';
import type { ActiveTab } from '../layout/Navbar';
import { readerCounterService, type GlobalPresenceStats } from '../../services/readerCounterService';
import { pwaService, type PWAState } from '../../services/pwaService';
import {
  getDailyStreakState,
  getDailyPersona,
  getDailyChapterSuggestion,
  type DailyStreakState
} from '../../services/dailyStreakService';
import { LegalModal, type LegalTab } from '../legal/LegalModal';
import {
  BIBLICAL_PERSONAS,
  MOST_REQUESTED_PERSONA_IDS,
  type BiblicalPersona
} from '../../data/biblicalPersonasData';

interface HomePageProps {
  onNavigate: (tab: ActiveTab, context?: any) => void;
  onSearchSubmit?: (query: string) => void;
}

type CharacterCategory =
  | 'featured'
  | 'jesus_apostolos'
  | 'profetas'
  | 'reis_juizes'
  | 'patriarcas'
  | 'mulheres'
  | 'todas';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [globalStats, setGlobalStats] = useState<GlobalPresenceStats>({
    onlineNow: null,
    uniqueReaders: null,
    globalTotal: null,
    globalToday: null
  });
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('termos');
  const [pwaState, setPwaState] = useState<PWAState>(() => pwaService.getState());
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  // Filtros da Galeria de Personagens Bíblicas na Landing Page
  const [characterSearch, setCharacterSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<CharacterCategory>('featured');
  const [showAllInCategory, setShowAllInCategory] = useState(false);

  useEffect(() => {
    let active = true;
    const syncNow = () => {
      readerCounterService.syncGlobalPresence(false).then((stats) => {
        if (active) setGlobalStats(stats);
      });
    };

    syncNow();
    const timer = setInterval(syncNow, 25000);
    const unsubPwa = pwaService.subscribe((state) => {
      setPwaState(state);
    });

    const handleLeave = () => {
      readerCounterService.syncGlobalPresence(true);
    };
    window.addEventListener('pagehide', handleLeave);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('pagehide', handleLeave);
      unsubPwa();
    };
  }, []);

  const [streakState, setStreakState] = useState<DailyStreakState>(() => getDailyStreakState());
  const dailyPersona = useMemo(() => getDailyPersona(), []);
  const dailyChapter = useMemo(() => getDailyChapterSuggestion(), []);

  useEffect(() => {
    const refreshStreak = () => setStreakState(getDailyStreakState());
    window.addEventListener('biblia-on-streak-updated', refreshStreak);
    window.addEventListener('focus', refreshStreak);
    return () => {
      window.removeEventListener('biblia-on-streak-updated', refreshStreak);
      window.removeEventListener('focus', refreshStreak);
    };
  }, []);

  const handleInstallClick = async () => {
    if (pwaState.isInstallable) {
      const ok = await pwaService.promptInstall();
      if (!ok) setShowInstallHelp(prev => !prev);
    } else {
      setShowInstallHelp(prev => !prev);
    }
  };

  const openLegal = (tab: LegalTab) => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  const openCharacterChat = (personaId: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_roundtable_active', 'false');
    }
    onNavigate('personas', { personaId });
  };

  const jesusPersona = useMemo(
    () => BIBLICAL_PERSONAS.find(p => p.id === 'jesus_cristo') || BIBLICAL_PERSONAS[0],
    []
  );

  // Avatares em destaque imediato no Hero
  const heroQuickCharacters = [
    { id: 'jesus_cristo', name: 'Jesus Cristo', role: 'Filho & Messias', icon: '🕊️', highlight: true },
    { id: 'abraao', name: 'Abraão', role: 'Pai da Fé', icon: '⛺' },
    { id: 'moises', name: 'Moisés', role: 'Legislador', icon: '📜' },
    { id: 'davi', name: 'Rei Davi', role: 'Salmista', icon: '👑' },
    { id: 'salomao', name: 'Salomão', role: 'Sabedoria', icon: '🏛️' },
    { id: 'paulo', name: 'Ap. Paulo', role: 'Missionário', icon: '⚔️' },
    { id: 'ester', name: 'Rainha Ester', role: 'Coragem', icon: '🌸' },
    { id: 'rute', name: 'Rute', role: 'Lealdade', icon: '🌾' }
  ];

  // Categorias focadas nas Personagens Bíblicas
  const categories: Array<{ id: CharacterCategory; label: string; icon: string }> = [
    { id: 'featured', label: 'Mais Procuradas', icon: '✨' },
    { id: 'jesus_apostolos', label: 'Jesus & Apóstolos', icon: '🕊️' },
    { id: 'profetas', label: 'Profetas', icon: '🔥' },
    { id: 'reis_juizes', label: 'Reis & Juízes', icon: '👑' },
    { id: 'patriarcas', label: 'Patriarcas', icon: '⛺' },
    { id: 'mulheres', label: 'Mulheres de Fé', icon: '🌸' },
    { id: 'todas', label: `Todas (${BIBLICAL_PERSONAS.length})`, icon: '📜' }
  ];

  const filteredCharacters: BiblicalPersona[] = useMemo(() => {
    const q = characterSearch.trim().toLowerCase();

    if (q) {
      return BIBLICAL_PERSONAS.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.archetypeLabel.toLowerCase().includes(q) ||
          p.eraLabel.toLowerCase().includes(q)
      );
    }

    switch (activeCategory) {
      case 'featured': {
        const featuredIds = [
          'jesus_cristo',
          'davi',
          'moises',
          'paulo',
          'abraao',
          'salomao',
          'ester',
          'rute',
          'pedro',
          'daniel',
          'elias',
          'jo',
          'noe',
          'jose_egito',
          'josue',
          'maria_mae_jesus'
        ];
        const ordered = featuredIds
          .map(id => BIBLICAL_PERSONAS.find(p => p.id === id))
          .filter(Boolean) as BiblicalPersona[];
        if (ordered.length > 0) return ordered;
        return MOST_REQUESTED_PERSONA_IDS.map(id => BIBLICAL_PERSONAS.find(p => p.id === id)).filter(
          Boolean
        ) as BiblicalPersona[];
      }
      case 'jesus_apostolos':
        return BIBLICAL_PERSONAS.filter(
          p => p.id === 'jesus_cristo' || p.archetype === 'apostolo_missionario'
        );
      case 'profetas':
        return BIBLICAL_PERSONAS.filter(p => p.archetype === 'profeta');
      case 'reis_juizes':
        return BIBLICAL_PERSONAS.filter(p => p.archetype === 'rei' || p.archetype === 'juiz');
      case 'patriarcas':
        return BIBLICAL_PERSONAS.filter(p => p.archetype === 'mentor_patriarca');
      case 'mulheres':
        return BIBLICAL_PERSONAS.filter(p => p.archetype === 'mulher_de_fe');
      case 'todas':
      default:
        return BIBLICAL_PERSONAS;
    }
  }, [activeCategory, characterSearch]);

  const visibleCharacters = showAllInCategory || characterSearch.trim()
    ? filteredCharacters
    : filteredCharacters.slice(0, 12);

  // Exemplos de conversas prontas para inspirar o utilizador
  const conversationStarters = [
    {
      personaId: 'jesus_cristo',
      personaName: 'Jesus Cristo',
      icon: '🕊️',
      topic: 'Paz & Esperança',
      question: 'Mestre, como vencer a ansiedade e encontrar paz verdadeira no dia a dia?'
    },
    {
      personaId: 'davi',
      personaName: 'Rei Davi',
      icon: '👑',
      topic: 'Coragem',
      question: 'Davi, o que te deu forças para enfrentar Golias quando todos tinham medo?'
    },
    {
      personaId: 'jo',
      personaName: 'Jó',
      icon: '⛺',
      topic: 'Perseverança',
      question: 'Jó, como conseguiste manter a fé mesmo passando por tantas perdas e dores?'
    },
    {
      personaId: 'salomao',
      personaName: 'Rei Salomão',
      icon: '🏛️',
      topic: 'Sabedoria',
      question: 'Salomão, qual é o segredo para tomar boas decisões na família e no trabalho?'
    },
    {
      personaId: 'ester',
      personaName: 'Rainha Ester',
      icon: '🌸',
      topic: 'Bravura',
      question: 'Ester, como encontraste coragem para falar em defesa do teu povo?'
    },
    {
      personaId: 'paulo',
      personaName: 'Apóstolo Paulo',
      icon: '⚔️',
      topic: 'Propósito',
      question: 'Paulo, como manter a alegria e o foco na fé mesmo em tempos difíceis?'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between w-full overflow-x-hidden">
      <section className="relative pt-5 sm:pt-8 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10 sm:space-y-14">

        {/* 1. EMBLEMAS SUPERIORES DISCRETOS */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#1E3E62]/50 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Diálogo Vivo com {BIBLICAL_PERSONAS.length} Personagens Bíblicas</span>
          </div>

          <div
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold backdrop-blur-sm shadow-sm"
            title="Contador global real de acessos em todos os dispositivos"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <Users className="w-3.5 h-3.5 text-emerald-500" />
            <span>
              {(globalStats.onlineNow ?? 1).toLocaleString()} Online Agora •{' '}
              {globalStats.uniqueReaders !== null
                ? `${globalStats.uniqueReaders.toLocaleString()} Leitores Diferentes`
                : 'A sincronizar leitores...'}
            </span>
          </div>
        </div>

        {/* 2. HERO PRINCIPAL 100% FOCADO EM JESUS CRISTO E PERSONAGENS BÍBLICAS */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#1E3E62] to-[#0B192C] border-2 border-[#D4AF37] p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold uppercase tracking-wider shadow-inner">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span>Jesus Cristo & Figuras Históricas da Bíblia</span>
            </div>

            <h1 className="font-title text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
              Diálogo Histórico com{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-200 to-[#D4AF37]">
                Figuras Bíblicas
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Converse diretamente com <strong>Jesus Cristo</strong>, os Apóstolos, Profetas, Reis, Patriarcas e Mulheres de Fé. Linguagem simples, voz personalizada e total fidelidade às Sagradas Escrituras.
            </p>

            {/* Destaque em Cartão para Jesus Cristo */}
            <div
              onClick={() => openCharacterChat(jesusPersona.id)}
              className="max-w-2xl mx-auto p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0B192C]/95 via-[#162F4D]/95 to-[#0B192C]/95 border border-[#D4AF37]/70 hover:border-[#D4AF37] shadow-xl cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] text-left flex flex-col sm:flex-row items-center justify-between gap-4 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                  {jesusPersona.avatarSymbol}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D4AF37] text-slate-950">
                      Destaque Principal
                    </span>
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                      <Volume2 className="w-3 h-3" />
                      <span>Com Voz</span>
                    </span>
                  </div>
                  <h2 className="font-title text-lg sm:text-xl font-bold text-white mt-1 group-hover:text-[#D4AF37] transition-colors">
                    {jesusPersona.name}
                  </h2>
                  <p className="text-xs text-slate-300 line-clamp-1">
                    {jesusPersona.title}
                  </p>
                </div>
              </div>
              <div className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-1.5 shadow-md shrink-0">
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Conversar Agora</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Mosaico de Acesso Rápido às Figuras Mais Procuradas */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-3">
                Toque em qualquer personagem para começar a conversar:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {heroQuickCharacters.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openCharacterChat(p.id)}
                    title={`Conversar diretamente com ${p.name}`}
                    className={`p-3 rounded-2xl text-center border transition-all cursor-pointer hover:scale-105 active:scale-95 group/avatar ${
                      p.highlight
                        ? 'bg-gradient-to-b from-[#1E3E62] to-[#0B192C] border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/50'
                        : 'bg-[#0B192C]/85 border-slate-700/80 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl mb-1 group-hover/avatar:scale-110 transition-transform">
                      {p.icon}
                    </div>
                    <div className="text-xs font-bold text-white truncate">{p.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{p.role}</div>
                    <div className="mt-1 text-[9px] text-[#D4AF37] font-semibold opacity-80 group-hover/avatar:opacity-100">
                      Conversar 💬
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Botões de Ação Principais */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openCharacterChat('jesus_cristo')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-slate-950 font-extrabold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center justify-center space-x-2 cursor-pointer border-2 border-white/40"
              >
                <MessageSquare className="w-5 h-5 text-slate-950 fill-current" />
                <span>Explorar Todas as {BIBLICAL_PERSONAS.length} Personagens Bíblicas</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Acesso Rápido aos 66 Livros da Bíblia e Desafios Infinitos */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('explorer')}
                className="px-4 py-2 rounded-xl bg-slate-900/80 hover:bg-[#1E3E62] text-slate-200 hover:text-[#D4AF37] border border-slate-700 hover:border-[#D4AF37]/60 text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <span>📖</span>
                <span>Ler os 66 Livros da Bíblia</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="px-4 py-2 rounded-xl bg-slate-900/80 hover:bg-[#1E3E62] text-slate-200 hover:text-[#D4AF37] border border-slate-700 hover:border-[#D4AF37]/60 text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <span>♾️</span>
                <span>Desafios Infinitos (Quiz)</span>
              </button>
            </div>

            {/* Selos de Qualidade */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[11px] text-slate-300">
              <span className="inline-flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Fidelidade à Tradução do Novo Mundo</span>
              </span>
              <span className="inline-flex items-center space-x-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Voz Personalizada & Microfone</span>
              </span>
              <span className="inline-flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>100% Gratuito & Linguagem Simples</span>
              </span>
            </div>
          </div>
        </div>

        {/* 2B. OFENSIVA DIÁRIA ("STREAK") & MISSÃO DO DIA */}
        {(() => {
          const completedCount =
            (streakState.missions.readChapter ? 1 : 0) +
            (streakState.missions.quiz ? 1 : 0) +
            (streakState.missions.personaChat ? 1 : 0);
          const progressPct = Math.round((completedCount / 3) * 100);
          const allDone = completedCount === 3;

          return (
            <div className="rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#132945] to-[#0B192C] border border-[#D4AF37]/50 p-5 sm:p-7 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5 text-orange-400 fill-current" />
                    <span>Ofensiva Diária • Missão de Hoje (3 min)</span>
                  </div>
                  <h2 className="font-title text-lg sm:text-2xl font-extrabold text-white">
                    {allDone ? '🎉 Missão Diária Concluída!' : 'Mantenha o seu ritmo bíblico diário'}
                  </h2>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <div className="px-4 py-2 rounded-2xl bg-slate-900/90 border border-orange-500/40 flex items-center space-x-2.5">
                    <Flame className={`w-6 h-6 ${streakState.currentStreak > 0 ? 'text-orange-400 fill-current animate-pulse' : 'text-slate-500'}`} />
                    <div className="text-left">
                      <div className="text-base sm:text-lg font-extrabold text-white leading-none">
                        {streakState.currentStreak} {streakState.currentStreak === 1 ? 'dia' : 'dias'}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Recorde: {streakState.bestStreak} {streakState.bestStreak === 1 ? 'dia' : 'dias'}
                      </div>
                    </div>
                  </div>
                  <div className="px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-[#D4AF37]/40 text-center">
                    <div className="text-sm font-extrabold text-[#D4AF37] leading-none">{completedCount}/3</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Hoje</div>
                  </div>
                </div>
              </div>

              {/* Barra de Progresso */}
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 via-[#D4AF37] to-emerald-400 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* 3 Missões Clicáveis */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('explorer', { bookId: dailyChapter.bookId, chapter: dailyChapter.chapter })}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    streakState.missions.readChapter
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900/75 border-slate-700/80 hover:border-[#D4AF37] text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${streakState.missions.readChapter ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#1E3E62] text-[#D4AF37]'}`}>
                      {streakState.missions.readChapter ? <CheckCircle2 className="w-5 h-5" /> : <BookOpen className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">
                        1. Ler {dailyChapter.bookName} {dailyChapter.chapter}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{dailyChapter.theme}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('quizzes')}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    streakState.missions.quiz
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900/75 border-slate-700/80 hover:border-[#D4AF37] text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${streakState.missions.quiz ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#1E3E62] text-amber-300'}`}>
                      {streakState.missions.quiz ? <CheckCircle2 className="w-5 h-5" /> : <Trophy className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">2. Desafio Relâmpago</div>
                      <div className="text-[11px] text-slate-400 truncate">Responder a 1 pergunta no Quiz</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => openCharacterChat(dailyPersona.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    streakState.missions.personaChat
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900/75 border-slate-700/80 hover:border-[#D4AF37] text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-base ${streakState.missions.personaChat ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#1E3E62] text-[#D4AF37]'}`}>
                      {streakState.missions.personaChat ? <CheckCircle2 className="w-5 h-5" /> : <span>{dailyPersona.avatarSymbol}</span>}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">3. Personagem do Dia</div>
                      <div className="text-[11px] text-slate-400 truncate">{dailyPersona.name}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* 3. GALERIA INTERATIVA DE PERSONAGENS BÍBLICAS (PESQUISA + CATEGORIAS) */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-title text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Escolha com Quem Deseja Conversar
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              Pesquise pelo nome ou filtre por grupo bíblico para abrir imediatamente o diálogo em primeira pessoa.
            </p>
          </div>

          {/* Barra de Pesquisa Exclusiva para Personagens Bíblicas */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={characterSearch}
              onChange={(e) => setCharacterSearch(e.target.value)}
              placeholder="Procurar personagem (ex: Jesus, Davi, Moisés, Paulo, Ester, Daniel, Jó)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#1E3E62]/60 border-2 border-slate-200 dark:border-slate-700 focus:border-[#D4AF37] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none shadow-sm transition-colors"
            />
            {characterSearch && (
              <button
                type="button"
                onClick={() => setCharacterSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                aria-label="Limpar pesquisa"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Abas de Categorias */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setCharacterSearch('');
                  setShowAllInCategory(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeCategory === cat.id && !characterSearch
                    ? 'bg-gradient-to-r from-[#D4AF37] to-amber-500 text-slate-950 shadow-md scale-105'
                    : 'bg-white dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Grade de Cartões das Personagens */}
          {visibleCharacters.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {visibleCharacters.map((persona) => {
                  const isJesus = persona.id === 'jesus_cristo';
                  return (
                    <div
                      key={persona.id}
                      onClick={() => openCharacterChat(persona.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between text-left ${
                        isJesus
                          ? 'bg-gradient-to-br from-[#1E3E62] to-[#0B192C] border-2 border-[#D4AF37] shadow-xl hover:scale-[1.02]'
                          : 'bg-white dark:bg-[#1E3E62]/35 border-slate-200 dark:border-slate-700/80 hover:border-[#D4AF37] hover:shadow-lg hover:scale-[1.02]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                            {persona.avatarSymbol}
                          </div>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-[#D4AF37] border border-slate-200 dark:border-slate-700 truncate max-w-[140px]">
                            {persona.archetypeLabel}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-title font-bold text-base text-slate-900 dark:text-white group-hover:text-[#D4AF37] transition-colors truncate">
                            {persona.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2 mt-0.5 leading-relaxed">
                            {persona.title}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-[#D4AF37]">
                        <span className="text-[10px] text-slate-400 font-mono truncate max-w-[135px]">
                          {persona.historicalPeriod}
                        </span>
                        <span className="inline-flex items-center space-x-1 shrink-0">
                          <span>Conversar</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredCharacters.length > 12 && !characterSearch && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllInCategory(prev => !prev)}
                    className="px-6 py-2.5 rounded-xl bg-white dark:bg-[#1E3E62]/70 border border-[#D4AF37]/50 hover:border-[#D4AF37] text-slate-800 dark:text-[#D4AF37] font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-sm"
                  >
                    {showAllInCategory
                      ? 'Mostrar menos personagens'
                      : `Ver todas as ${filteredCharacters.length} personagens desta categoria`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-10 rounded-2xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Nenhuma personagem encontrada para "{characterSearch}"
              </p>
              <button
                type="button"
                onClick={() => setCharacterSearch('')}
                className="text-xs text-[#D4AF37] font-bold hover:underline cursor-pointer"
              >
                Limpar pesquisa e ver todas as personagens
              </button>
            </div>
          )}
        </div>

        {/* 3B. LABORATÓRIO VIVO: TRIBUNAL, EDIÇÃO DO ANO & SIMULADOR E SE */}
        <div className="space-y-4">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Laboratório Vivo • Experiências Exclusivas</span>
            </div>
            <h2 className="font-title text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Explore a Bíblia Como Nunca Antes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('lab', { subTab: 'tribunal' })}
              className="p-5 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-left transition-all cursor-pointer space-y-2.5 group shadow-lg"
            >
              <div className="text-2xl">⚖️</div>
              <div className="font-title font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors">
                Tribunal Bíblico Interativo
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Interrogue testemunhas em julgamentos como Jesus diante de Pilatos, Nabote vs. Acabe e Salomão, examine as leis e dê o seu veredicto.
              </p>
              <div className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1 pt-1">
                <span>Entrar na Audiência</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('lab', { subTab: 'chronicle' })}
              className="p-5 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-left transition-all cursor-pointer space-y-2.5 group shadow-lg"
            >
              <div className="text-2xl">🕰️</div>
              <div className="font-title font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors">
                Edição Histórica do Ano
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Escolha um ano (1000 a.C., 740 a.C., 607 a.C., 539 a.C., 33 d.C., 56 d.C.) e veja reis, profetas vivos, livros escritos e manchetes em sincronia.
              </p>
              <div className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1 pt-1">
                <span>Abrir Primeira Página</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('lab', { subTab: 'whatif' })}
              className="p-5 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-left transition-all cursor-pointer space-y-2.5 group shadow-lg"
            >
              <div className="text-2xl">🧬</div>
              <div className="font-title font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors">
                Simulador "E Se...?"
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Teste encruzilhadas históricas de Roboão, Jonas, Acaz, Zedequias e Ester e compare lado a lado com o registo bíblico real.
              </p>
              <div className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1 pt-1">
                <span>Simular Encruzilhada</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('lab', { subTab: 'journey' })}
              className="p-5 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-left transition-all cursor-pointer space-y-2.5 group shadow-lg"
            >
              <div className="text-2xl">🧭</div>
              <div className="font-title font-bold text-base text-white group-hover:text-[#D4AF37] transition-colors">
                Jornadas Bíblicas
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Percorra passo a passo as rotas reais do Êxodo, de Davi no deserto, das viagens de Paulo e da semana final de Jesus.
              </p>
              <div className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1 pt-1">
                <span>Iniciar Jornada</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>

        {/* 4. IDEIAS DE PERGUNTAS PARA COMEÇAR A CONVERSAR */}
        <div className="space-y-5">
          <div className="text-center space-y-1.5">
            <h2 className="font-title text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              O Que Gostaria de Perguntar Hoje?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Clique num dos temas abaixo para abrir o chat diretamente com a personagem certa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {conversationStarters.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => openCharacterChat(item.personaId)}
                className="p-4 rounded-2xl bg-white dark:bg-[#1E3E62]/35 border border-slate-200 dark:border-slate-700/80 hover:border-[#D4AF37] transition-all cursor-pointer text-left flex flex-col justify-between space-y-3 group hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.personaName}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-[#D4AF37] bg-amber-500/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                      {item.topic}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    “{item.question}”
                  </p>
                </div>
                <div className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1">
                  <span>Perguntar a {item.personaName}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>

      </section>

      {/* RODAPÉ LIMPO E FOCADO */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#071322] py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1E3E62] to-[#0B192C] p-1 border border-[#D4AF37]/50">
                  <img src="/logo.svg" alt="BIBLIA ON" className="w-full h-full object-contain" />
                </div>
                <span className="font-title font-bold text-base text-slate-900 dark:text-white">
                  BIBLIA ON
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Diálogos históricos com Jesus Cristo e mais de {BIBLICAL_PERSONAS.length - 1} figuras bíblicas, fundamentados na Tradução do Novo Mundo.
              </p>
              <div className="text-[11px] font-semibold text-emerald-500 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>100% Gratuito • Sem Publicidade • Privado</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!pwaState.isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="px-4 py-2 rounded-xl bg-[#1E3E62] hover:bg-[#274E78] text-[#D4AF37] border border-[#D4AF37]/40 font-semibold text-xs flex items-center space-x-1.5 cursor-pointer transition-colors"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Instalar no Telemóvel</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => openLegal('termos')}
                className="hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                Termos de Uso
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => openLegal('privacidade')}
                className="hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                Privacidade
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => openLegal('faq')}
                className="hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                FAQ
              </button>
            </div>
          </div>

          {showInstallHelp && (
            <div className="p-4 rounded-2xl bg-slate-800/90 border border-[#D4AF37]/40 text-xs text-slate-300 space-y-2">
              <div className="font-bold text-[#D4AF37] flex items-center justify-between">
                <span>Como instalar a BIBLIA ON no seu ecrã inicial:</span>
                <button
                  type="button"
                  onClick={() => setShowInstallHelp(false)}
                  className="text-slate-400 hover:text-white underline cursor-pointer"
                >
                  Fechar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                <div><strong>Android:</strong> Menu ⋮ → "Adicionar ao ecrã principal".</div>
                <div><strong>iPhone / iPad:</strong> Partilhar 📤 → "Adicionar ao Ecrã Principal".</div>
                <div><strong>Computador:</strong> Ícone ⊕ na barra de endereços.</div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
            <div>
              © 2026 <strong>BIBLIA ON</strong> — Diálogo Histórico com Figuras Bíblicas
            </div>
            <div className="flex items-center space-x-2 text-slate-500">
              <Heart className="w-3 h-3 text-[#D4AF37]" />
              <span>Tradução do Novo Mundo (TNM) • Sem Fins Lucrativos</span>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalModalTab}
      />
    </div>
  );
};
