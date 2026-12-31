// src/components/layout/Navbar.tsx
import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Compass,
  Bookmark,
  Sun,
  Moon,
  Menu,
  X,
  Globe,
  MessageSquare,
  Download,
  Infinity as InfinityIcon,
  Landmark,
  Scale
} from 'lucide-react';
import { I18N_TRANSLATIONS, type LanguageCode } from '../../data/i18nData';
import { pwaService } from '../../services/pwaService';

export type ActiveTab =
  | 'home'
  | 'codex'
  | 'explorer'
  | 'historians'
  | 'lab'
  | 'chat'
  | 'personas'
  | 'tool_assistant'
  | 'characters'
  | 'lexicon'
  | 'prophecies'
  | 'contradictions'
  | 'atlas'
  | 'timeline'
  | 'life'
  | 'quizzes'
  | 'library'
  | 'plans'
  | 'tutor'
  | 'compare'
  | 'genealogy'
  | 'donations'
  | 'admin';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  fontSize: 'small' | 'normal' | 'large';
  setFontSize: (size: 'small' | 'normal' | 'large') => void;
  isOfflineMode: boolean;
  currentLang: LanguageCode;
  setCurrentLang: (lang: LanguageCode) => void;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isDarkMode,
  setIsDarkMode,
  fontSize,
  setFontSize,
  currentLang,
  setCurrentLang,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}) => {
  const [internalMobileMenuOpen, setInternalMobileMenuOpen] = useState(false);
  const mobileMenuOpen = isMobileMenuOpen !== undefined ? isMobileMenuOpen : internalMobileMenuOpen;
  const setMobileMenuOpen = (open: boolean) => {
    if (setIsMobileMenuOpen) {
      setIsMobileMenuOpen(open);
    } else {
      setInternalMobileMenuOpen(open);
    }
  };
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [pwaState, setPwaState] = useState(pwaService.getState());

  // Acesso secreto ao Painel Administrativo por 5 cliques no logotipo
  const logoClicksRef = React.useRef<number>(0);
  const logoClickTimeoutRef = React.useRef<any>(null);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    logoClicksRef.current += 1;

    if (logoClicksRef.current >= 5) {
      if (logoClickTimeoutRef.current) clearTimeout(logoClickTimeoutRef.current);
      logoClicksRef.current = 0;
      handleSelectTab('admin');
      return;
    }

    if (logoClicksRef.current === 1 && activeTab !== 'home') {
      handleSelectTab('home');
    }

    if (logoClickTimeoutRef.current) clearTimeout(logoClickTimeoutRef.current);
    logoClickTimeoutRef.current = setTimeout(() => {
      logoClicksRef.current = 0;
    }, 2500);
  };

  useEffect(() => {
    const unsubPwa = pwaService.subscribe((s) => setPwaState(s));
    return () => {
      unsubPwa();
    };
  }, []);

  const t = I18N_TRANSLATIONS[currentLang];

  // Menu Ultra-Limpo: Início, Figuras Bíblicas, Bíblia (66 Livros), Desafios Infinitos e Notas
  const navItems: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    special?: boolean;
  }> = [
    { id: 'home', label: t.nav.home, icon: Compass },
    { id: 'personas', label: 'Jesus & Figuras Bíblicas', icon: MessageSquare, special: true },
    { id: 'historians', label: 'Historiadores (Josefo)', icon: Landmark },
    { id: 'lab', label: 'Laboratório Vivo', icon: Scale },
    { id: 'explorer', label: 'Bíblia (66 Livros)', icon: BookOpen },
    { id: 'quizzes', label: 'Desafios Infinitos', icon: InfinityIcon },
    { id: 'library', label: t.nav.library, icon: Bookmark }
  ];

  const languages: { code: LanguageCode; label: string }[] = [
    { code: 'pt', label: 'Português' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B192C] text-white border-b border-slate-700/60 shadow-md">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Marca */}
          <div
            className="flex items-center space-x-3 cursor-pointer group select-none shrink-0"
            onClick={handleLogoClick}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E3E62] to-[#0B192C] p-1.5 border border-[#D4AF37]/50 shadow-inner group-hover:border-[#D4AF37] transition-all">
              <img src="/logo.svg" alt="BIBLIA ON" className="w-full h-full object-contain pointer-events-none" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-title font-bold text-lg tracking-wider text-slate-100 group-hover:text-[#D4AF37] transition-colors">
                  {t.appName}
                </span>
                <span className="bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded tracking-wide border border-[#D4AF37]/30">
                  {t.freeBadge}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block truncate max-w-[200px]">
                Diálogo Histórico com Figuras Bíblicas
              </p>
            </div>
          </div>

          {/* Navegação Principal (responsiva sem corte em janelas médias) */}
          <nav className="hidden xl:flex items-center space-x-1 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isSpecial = item.special;

              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center space-x-1.5 px-2.5 2xl:px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/60 shadow-sm'
                      : isSpecial
                        ? 'bg-amber-500/15 text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-amber-500/25'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive || isSpecial ? 'text-[#D4AF37]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Controles Compactos da Direita */}
          <div className="flex items-center space-x-2 shrink-0">
            {pwaState.isInstallable && (
              <button
                onClick={() => pwaService.promptInstall()}
                className="hidden lg:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-bold text-xs hover:scale-105 transition-all shadow-md cursor-pointer"
                title="Instalar BIBLIA ON no dispositivo"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Instalar</span>
              </button>
            )}

            {/* Seletor de Idioma */}
            <div className="relative hidden sm:block shrink-0">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300 hover:text-white hover:border-[#D4AF37] transition-colors cursor-pointer"
                title="Selecionar Idioma"
              >
                <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="uppercase font-mono text-[11px] font-bold">{currentLang}</span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-[#0B192C] border border-slate-700 rounded-xl shadow-2xl py-1 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setCurrentLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        currentLang === l.code
                          ? 'bg-[#1E3E62] text-[#D4AF37] font-semibold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Alternar Tema Claro/Escuro */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-[#D4AF37] hover:bg-slate-700/80 border border-slate-700 transition-colors shrink-0 cursor-pointer"
              title={isDarkMode ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro'}
              aria-label="Alternar tema visual"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-200" />}
            </button>

            {/* Botão Menu Mobile / Tablet */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white shrink-0 cursor-pointer"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile / Tablet Ultra-Limpo */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0B192C] border-b border-slate-700 px-4 pt-3 pb-5 space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/50'
                      : item.special
                        ? 'bg-amber-500/10 text-[#D4AF37] border border-[#D4AF37]/30'
                        : 'text-slate-300 hover:bg-slate-800 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive || item.special ? 'text-[#D4AF37]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className="text-[11px] text-slate-400 font-medium">Idioma:</span>
              <div className="flex space-x-1">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setCurrentLang(l.code)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase cursor-pointer ${
                      currentLang === l.code
                        ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/50'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {l.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className="text-[11px] text-slate-400 font-medium">Fonte:</span>
              <div className="flex space-x-1">
                {(['small', 'normal', 'large'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFontSize(s)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                      fontSize === s
                        ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/50'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {s === 'small' ? 'A-' : s === 'normal' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {pwaState.isInstallable && (
            <button
              onClick={() => {
                pwaService.promptInstall();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-bold rounded-xl shadow-md text-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Instalar Aplicativo BIBLIA ON</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
