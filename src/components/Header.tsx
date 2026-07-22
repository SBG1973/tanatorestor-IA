import React from 'react';
import { FlaskConical, User, Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  technicianName: string;
  mortuaryName: string;
  onOpenSettings: () => void;
  isAiActive?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  technicianName,
  mortuaryName,
  onOpenSettings,
  isAiActive = true,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA] dark:bg-[#1A1A1A] border-b border-[#1A1A1A] dark:border-[#EAE7DF] px-4 py-3 transition-colors">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-[#1A1A1A] dark:border-[#F4F1EA] bg-[#1A1A1A] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] flex items-center justify-center font-bold">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-playfair font-black text-xl text-[#1A1A1A] dark:text-[#F4F1EA] tracking-tight leading-none uppercase">
                TanaAssist AI
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-sans font-bold tracking-[0.15em] uppercase bg-[#EAE7DF] text-[#1A1A1A] dark:bg-[#2A2A2A] dark:text-[#F4F1EA] px-2 py-0.5 border border-[#1A1A1A] dark:border-[#EAE7DF]">
                <Sparkles className="w-3 h-3 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                IA Clínica
              </span>
            </div>
            <p className="text-[11px] font-sans uppercase tracking-widest text-[#1A1A1A]/70 dark:text-[#F4F1EA]/70 font-semibold truncate max-w-[200px] sm:max-w-xs mt-0.5">
              {mortuaryName || 'Centro de Tanatopraxia'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 border border-[#1A1A1A] dark:border-[#F4F1EA] bg-[#FFFFFF] dark:bg-[#2A2A2A] text-[#1A1A1A] dark:text-[#F4F1EA] text-xs font-sans font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            <span className="truncate max-w-[140px]">{technicianName}</span>
          </div>

          <button
            onClick={onOpenSettings}
            className="w-10 h-10 border border-[#1A1A1A] dark:border-[#F4F1EA] bg-[#FFFFFF] dark:bg-[#2A2A2A] hover:bg-[#1A1A1A] hover:text-[#F4F1EA] dark:hover:bg-[#F4F1EA] dark:hover:text-[#1A1A1A] flex items-center justify-center text-[#1A1A1A] dark:text-[#F4F1EA] transition-colors cursor-pointer"
            title="Ajustes y Perfil"
            id="header-user-settings-btn"
          >
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

