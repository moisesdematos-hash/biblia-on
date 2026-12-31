// src/App.tsx
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar, type ActiveTab } from './components/layout/Navbar';
import { HomePage } from './components/home/HomePage';
import { BottomNav } from './components/layout/BottomNav';
import { Bot, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import type { LanguageCode } from './data/i18nData';
import { ensureFullBibleLoaded } from './services/bibleTextService';

// Carregamento Sob Demanda (Code-Splitting) para Inicialização Ultra-Rápida em Telemóveis
const BibleExplorer = lazy(() => import('./components/explorer/BibleExplorer').then(m => ({ default: m.BibleExplorer })));
const AIChat = lazy(() => import('./components/chat/AIChat').then(m => ({ default: m.AIChat })));
const CharactersEncyclopedia = lazy(() => import('./components/characters/CharactersEncyclopedia').then(m => ({ default: m.CharactersEncyclopedia })));
const OriginalWordsLab = lazy(() => import('./components/lexicon/OriginalWordsLab').then(m => ({ default: m.OriginalWordsLab })));
const PropheciesLab = lazy(() => import('./components/prophecies/PropheciesLab').then(m => ({ default: m.PropheciesLab })));
const ContradictionsInvestigator = lazy(() => import('./components/contradictions/ContradictionsInvestigator').then(m => ({ default: m.ContradictionsInvestigator })));
const AtlasAndTimeline = lazy(() => import('./components/atlas/AtlasAndTimeline').then(m => ({ default: m.AtlasAndTimeline })));
const LifeGuidanceView = lazy(() => import('./components/life/LifeGuidanceView').then(m => ({ default: m.LifeGuidanceView })));
const QuizzesView = lazy(() => import('./components/quizzes/QuizzesView').then(m => ({ default: m.QuizzesView })));
const PersonalLibrary = lazy(() => import('./components/library/PersonalLibrary').then(m => ({ default: m.PersonalLibrary })));
const DonationsAndTransparency = lazy(() => import('./components/donations/DonationsAndTransparency').then(m => ({ default: m.DonationsAndTransparency })));
const AdminPanel = lazy(() => import('./components/admin/AdminPanel').then(m => ({ default: m.AdminPanel })));
const GenealogyTree = lazy(() => import('./components/genealogy/GenealogyTree').then(m => ({ default: m.GenealogyTree })));
const ReadingPlansView = lazy(() => import('./components/readingPlans/ReadingPlansView').then(m => ({ default: m.ReadingPlansView })));
const AdaptiveTutor = lazy(() => import('./components/tutor/AdaptiveTutor').then(m => ({ default: m.AdaptiveTutor })));
const TranslationComparator = lazy(() => import('./components/translations/TranslationComparator').then(m => ({ default: m.TranslationComparator })));
const LivingCodexView = lazy(() => import('./components/codex/LivingCodexView').then(m => ({ default: m.LivingCodexView })));
const CharacterDialogView = lazy(() => import('./components/characters/CharacterDialogView').then(m => ({ default: m.CharacterDialogView })));
const HistoriansView = lazy(() => import('./components/historians/HistoriansView').then(m => ({ default: m.HistoriansView })));
const UnthinkableLabView = lazy(() => import('./components/lab/UnthinkableLabView').then(m => ({ default: m.UnthinkableLabView })));
const ToolExpertChat = lazy(() => import('./components/assistant/ToolExpertChat').then(m => ({ default: m.ToolExpertChat })));

// Indicador elegante de carregamento sob demanda
const ModuleLoadingFallback: React.FC = () => (
  <div className="min-h-[450px] flex flex-col items-center justify-center p-8 space-y-4 animate-in fade-in duration-200">
    <div className="relative flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-2 border-slate-700/60 border-t-[#D4AF37] animate-spin" />
      <Sparkles className="w-5 h-5 text-[#D4AF37] absolute animate-pulse" />
    </div>
    <div className="text-center space-y-1">
      <h3 className="font-title text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">
        A carregar módulo bíblico...
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
        Otimização de dados para navegação ultrarrápida
      </p>
    </div>
  </div>
);

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [currentLang, setCurrentLang] = useState<LanguageCode>('pt');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('biblia_on_theme');
      return saved ? saved === 'dark' : true;
    }
    return true;
  });
  const [fontSize, setFontSize] = useState<'small' | 'normal' | 'large'>('normal');
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [chatInitialQuery, setChatInitialQuery] = useState<string>('');
  const [explorerTarget, setExplorerTarget] = useState<{ bookId?: string; chapter?: number }>({});
  const [selectedPersonaTarget, setSelectedPersonaTarget] = useState<string | undefined>(undefined);
  const [labSubTabTarget, setLabSubTabTarget] = useState<'tribunal' | 'chronicle' | 'whatif' | 'journey'>('tribunal');
  const [tabHistory, setTabHistory] = useState<Array<{ tab: ActiveTab; context?: any }>>([{ tab: 'home' }]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [isFloatingExpertOpen, setIsFloatingExpertOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Pré-carrega os 66 livros da Bíblia em segundo plano para leitura instantânea
  useEffect(() => {
    ensureFullBibleLoaded().catch(() => {});
  }, []);

  // Sincroniza tema no elemento html
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('biblia_on_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('biblia_on_theme', 'light');
    }
  }, [isDarkMode]);

  // Monitora conectividade offline/online
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const applyTabAndContext = (targetTab: ActiveTab, context?: any) => {
    if (targetTab === 'explorer' && context) {
      setExplorerTarget(context);
    }
    if (targetTab === 'personas' && context?.personaId) {
      setSelectedPersonaTarget(context.personaId);
    }
    if (targetTab === 'lab' && context?.subTab) {
      setLabSubTabTarget(context.subTab);
    }
    setActiveTab(targetTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: ActiveTab | string, context?: any) => {
    const targetTab = tab as ActiveTab;
    const current = tabHistory[historyIndex];
    const sameTarget =
      current &&
      current.tab === targetTab &&
      JSON.stringify(current.context ?? null) === JSON.stringify(context ?? null);

    if (!sameTarget) {
      const nextHistory = [...tabHistory.slice(0, historyIndex + 1), { tab: targetTab, context }];
      setTabHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);
    }
    applyTabAndContext(targetTab, context);
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < tabHistory.length - 1;

  const handleGoBack = () => {
    if (!canGoBack) return;
    const nextIdx = historyIndex - 1;
    const entry = tabHistory[nextIdx];
    setHistoryIndex(nextIdx);
    applyTabAndContext(entry.tab, entry.context);
  };

  const handleGoForward = () => {
    if (!canGoForward) return;
    const nextIdx = historyIndex + 1;
    const entry = tabHistory[nextIdx];
    setHistoryIndex(nextIdx);
    applyTabAndContext(entry.tab, entry.context);
  };

  const handleSearchSubmit = (query: string) => {
    setChatInitialQuery(query);
    handleNavigate('chat');
  };

  const handleOpenExplorerFromPlan = (_bookName: string, chapter: number) => {
    handleNavigate('explorer', { chapter });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B192C] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 overflow-x-clip w-full max-w-full">
      {/* Barra de Navegação Superior */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        fontSize={fontSize}
        setFontSize={setFontSize}
        isOfflineMode={isOffline}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Conteúdo Dinâmico com Carregamento Otimizado (Suspense) */}
      <main className="flex-1 pb-20 md:pb-8 w-full max-w-full">
        {/* Barra Global Discreta de Navegação Voltar / Avançar entre Abas */}
        {(canGoBack || canGoForward) && (
          <div className="bg-slate-100/90 dark:bg-[#07111E]/90 border-b border-slate-200 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 py-2">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleGoBack}
                  disabled={!canGoBack}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B192C] border border-slate-300 dark:border-slate-700 hover:border-[#D4AF37] text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs"
                  title="Voltar para a aba anterior"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Voltar</span>
                </button>
                <button
                  type="button"
                  onClick={handleGoForward}
                  disabled={!canGoForward}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B192C] border border-slate-300 dark:border-slate-700 hover:border-[#D4AF37] text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs"
                  title="Avançar para a próxima aba"
                >
                  <span>Avançar</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </button>
              </div>
              {activeTab !== 'home' && (
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Ir para Início →
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onSearchSubmit={handleSearchSubmit}
          />
        ) : (
          <Suspense fallback={<ModuleLoadingFallback />}>
            {/* Chave de Ouro: O Codex Vivo */}
            {activeTab === 'codex' && <LivingCodexView />}

            {/* Mecanismo de Diálogo com Personagens Bíblicos */}
            {activeTab === 'personas' && (
              <CharacterDialogView
                initialPersonaId={selectedPersonaTarget}
                onNavigate={handleNavigate}
              />
            )}

            {/* Conversa com Historiadores Antigos (Josefo, Heródoto, Tácito, etc.) */}
            {activeTab === 'historians' && <HistoriansView />}

            {/* Laboratório Vivo: Tribunal Bíblico, Edição do Ano e Simulador E Se */}
            {activeTab === 'lab' && (
              <UnthinkableLabView
                initialSubTab={labSubTabTarget}
                onNavigate={handleNavigate}
              />
            )}

            {activeTab === 'explorer' && (
              <BibleExplorer
                initialBookId={explorerTarget.bookId || 'gen'}
                initialChapter={explorerTarget.chapter || 1}
                fontSize={fontSize}
              />
            )}

            {activeTab === 'chat' && (
              <AIChat
                initialQuery={chatInitialQuery}
                isOfflineMode={isOffline}
              />
            )}

            {activeTab === 'plans' && (
              <ReadingPlansView onOpenExplorer={handleOpenExplorerFromPlan} />
            )}

            {activeTab === 'tutor' && <AdaptiveTutor />}

            {activeTab === 'genealogy' && <GenealogyTree />}

            {activeTab === 'compare' && <TranslationComparator />}

            {activeTab === 'characters' && <CharactersEncyclopedia />}

            {activeTab === 'lexicon' && <OriginalWordsLab />}

            {activeTab === 'prophecies' && <PropheciesLab />}

            {activeTab === 'contradictions' && <ContradictionsInvestigator />}

            {activeTab === 'atlas' && <AtlasAndTimeline initialMode="atlas" />}

            {activeTab === 'timeline' && <AtlasAndTimeline initialMode="timeline" />}

            {activeTab === 'life' && <LifeGuidanceView />}

            {activeTab === 'quizzes' && <QuizzesView />}

            {activeTab === 'library' && <PersonalLibrary />}

            {activeTab === 'donations' && <DonationsAndTransparency />}

            {activeTab === 'admin' && <AdminPanel />}

            {/* Chat da Ferramenta Expert em Todas as Funcionalidades */}
            {activeTab === 'tool_assistant' && (
              <div className="py-6 px-4">
                <ToolExpertChat onNavigate={handleNavigate} isFloating={false} />
              </div>
            )}
          </Suspense>
        )}
      </main>

      {/* Botão Flutuante do Especialista com Ícone Aprimorado, Pirueta 3D e Convite de Curiosidade */}
      {!isFloatingExpertOpen && activeTab !== 'tool_assistant' && (
        <div
          className={`fixed bottom-24 right-4 sm:bottom-28 sm:right-6 z-40 items-center gap-2.5 ${
            activeTab === 'personas' || activeTab === 'chat' ? 'hidden sm:flex' : 'flex'
          }`}
        >
          {/* Balão periódico de curiosidade (não bloqueia cliques) */}
          <button
            type="button"
            onClick={() => setIsFloatingExpertOpen(true)}
            className="assistant-curiosity-peek hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#0B192C]/95 text-[#D4AF37] text-[11px] font-bold border border-[#D4AF37]/60 shadow-2xl cursor-pointer hover:bg-[#1E3E62] transition-colors"
            aria-label="Perguntar ao Especialista Bíblico"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '5s' }} />
            <span>Tenho respostas da Bíblia! ✨</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFloatingExpertOpen(true)}
            className="assistant-pirouette relative p-3 sm:p-3.5 rounded-full bg-gradient-to-tr from-[#0B192C] via-[#1E3E62] to-[#0B192C] text-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.45)] hover:scale-110 active:scale-95 transition-transform cursor-pointer border-2 border-[#D4AF37] ring-4 ring-[#D4AF37]/25 group flex items-center justify-center"
            title="Abrir o Especialista Bíblico & Guia do BIBLIA ON"
            aria-label="Abrir Especialista Bíblico BIBLIA ON"
          >
            {/* Anel orbital sutil */}
            <span className="absolute inset-0 rounded-full border border-dashed border-amber-300/60 animate-spin" style={{ animationDuration: '12s' }} />

            {/* Ícone composto: Bot + Sparkle */}
            <span className="relative flex items-center justify-center">
              <Bot className="w-6 h-6 text-[#D4AF37] drop-shadow-[0_0_6px_rgba(212,175,55,0.8)]" />
              <Sparkles className="w-3 h-3 text-amber-200 absolute -top-1.5 -left-1.5 animate-pulse" />
            </span>

            {/* Indicador vivo verde */}
            <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#0B192C]"></span>
            </span>

            {/* Tooltip no hover */}
            <span className="pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#0B192C] text-[#D4AF37] text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-[#D4AF37]/50 shadow-xl hidden sm:inline-block">
              Especialista Bíblico • Clique para abrir
            </span>
          </button>
        </div>
      )}

      {/* Janela Flutuante do Especialista */}
      {isFloatingExpertOpen && (
        <Suspense fallback={null}>
          <ToolExpertChat
            isFloating={true}
            isOpen={isFloatingExpertOpen}
            onClose={() => setIsFloatingExpertOpen(false)}
            onNavigate={(tab, ctx) => {
              handleNavigate(tab, ctx);
            }}
          />
        </Suspense>
      )}

      {/* Barra de Navegação Inferior Mobile (PWA & Ergonomia) */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          handleNavigate(tab);
          setIsMobileMenuOpen(false);
        }}
        onOpenMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />
    </div>
  );
};
