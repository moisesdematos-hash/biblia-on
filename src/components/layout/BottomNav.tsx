// src/components/layout/BottomNav.tsx
import React from 'react';
import {
  Compass,
  BookOpen,
  MessageSquare,
  Bookmark,
  Infinity as InfinityIcon
} from 'lucide-react';
import type { ActiveTab } from './Navbar';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  isMobileMenuOpen = false
}) => {
  const items: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    special?: boolean;
  }> = [
    { id: 'home', label: 'Início', icon: Compass },
    { id: 'personas', label: 'Figuras', icon: MessageSquare, special: true },
    { id: 'explorer', label: 'Bíblia', icon: BookOpen },
    { id: 'quizzes', label: 'Desafios', icon: InfinityIcon },
    { id: 'library', label: 'Notas', icon: Bookmark }
  ];

  return (
    <nav
      aria-label="Navegação Principal Mobile"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B192C]/95 backdrop-blur-md border-t border-slate-700/80 md:hidden px-2 py-1 shadow-2xl safe-area-bottom"
    >
      <div className="grid grid-cols-5 items-center justify-around h-14 max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id && !isMobileMenuOpen;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'text-[#D4AF37] font-bold scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div
                className={`p-1 rounded-lg ${
                  isActive
                    ? 'bg-[#1E3E62]/80 border border-[#D4AF37]/40 shadow-sm'
                    : ''
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : item.special
                        ? 'text-amber-400'
                        : 'text-slate-400'
                  }`}
                />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5 truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
