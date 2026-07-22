import React from 'react';
import { FilePlus2, History, Calculator, Settings } from 'lucide-react';

export type TabType = 'protocolos' | 'historial' | 'calculadora' | 'ajustes';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  savedCasesCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  savedCasesCount = 0,
}) => {
  const tabs: { id: TabType; label: string; icon: React.ElementType; badge?: number }[] = [
    {
      id: 'protocolos',
      label: 'Protocolos',
      icon: FilePlus2,
    },
    {
      id: 'historial',
      label: 'Historial',
      icon: History,
      badge: savedCasesCount,
    },
    {
      id: 'calculadora',
      label: 'Calculadora',
      icon: Calculator,
    },
    {
      id: 'ajustes',
      label: 'Ajustes',
      icon: Settings,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#F4F1EA]/95 dark:bg-[#1A1A1A]/95 backdrop-blur-md border-t border-[#1A1A1A] dark:border-[#EAE7DF] px-2 py-2">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              id={`nav-tab-${tab.id}`}
              className={`relative flex flex-col items-center justify-center px-4 py-2 border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] border-[#1A1A1A] dark:border-[#F4F1EA] shadow-[2px_2px_0px_#1A1A1A]'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] dark:bg-[#2A2A2A] dark:text-[#F4F1EA] border-[#1A1A1A]/30 dark:border-[#EAE7DF]/30 hover:border-[#1A1A1A]'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {tab.badge && tab.badge > 0 ? (
                  <span
                    className={`absolute -top-2 -right-2 text-[9px] font-bold px-1.5 py-0.2 border ${
                      isActive
                        ? 'bg-[#F4F1EA] text-[#1A1A1A] border-[#1A1A1A]'
                        : 'bg-[#1A1A1A] text-[#F4F1EA] border-[#FFFFFF]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-sans font-bold tracking-[0.15em] uppercase mt-1">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

