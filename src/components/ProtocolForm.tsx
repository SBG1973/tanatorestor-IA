import React from 'react';
import { ConditionType } from '../types';
import { CONDITION_OPTIONS } from '../data/defaults';
import { Sparkles, Zap, Stethoscope, Scale, Clock, ChevronDown } from 'lucide-react';

interface ProtocolFormProps {
  condition: ConditionType;
  setCondition: (cond: ConditionType) => void;
  notes: string;
  setNotes: (notes: string) => void;
  weight: number;
  setWeight: (w: number) => void;
  postMortemHours: number;
  setPostMortemHours: (h: number) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const ProtocolForm: React.FC<ProtocolFormProps> = ({
  condition,
  setCondition,
  notes,
  setNotes,
  weight,
  setWeight,
  postMortemHours,
  setPostMortemHours,
  onSubmit,
  isLoading,
}) => {
  return (
    <div className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] p-6 sm:p-8 shadow-[4px_4px_0px_#1A1A1A] transition-all">
      <div className="text-center mb-6 pb-6 border-b border-[#1A1A1A]/20 dark:border-[#EAE7DF]/20">
        <span className="text-[10px] font-sans font-bold tracking-[0.25em] uppercase text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 block mb-2">
          Protocolo & Preparación Tanatológica
        </span>
        <h2 className="font-playfair text-2xl sm:text-3xl font-black text-[#1A1A1A] dark:text-[#F4F1EA] uppercase tracking-tight">
          Asistente de Tanatopraxia
        </h2>
        <p className="text-xs sm:text-sm font-newsreader italic text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80 mt-2 max-w-lg mx-auto">
          Asistente inteligente para la preparación e informes tanatológicos. Configure los parámetros clínicos para generar un protocolo de preservación asistido por IA.
        </p>
      </div>

      <div className="space-y-6">
        {/* Dropdown Selector */}
        <div>
          <label
            htmlFor="condition-select"
            className="block text-xs font-sans font-bold tracking-[0.15em] uppercase text-[#1A1A1A] dark:text-[#F4F1EA] mb-2"
          >
            Estado del cuerpo o diagnóstico:
          </label>
          <div className="relative">
            <select
              id="condition-select"
              value={condition}
              onChange={(e) => setCondition(e.target.value as ConditionType)}
              className="w-full h-12 pl-4 pr-10 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] dark:border-[#EAE7DF] text-[#1A1A1A] dark:text-[#F4F1EA] text-sm font-semibold outline-none transition-all appearance-none cursor-pointer"
            >
              {CONDITION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 text-[#1A1A1A] dark:text-[#F4F1EA] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Clinical Quick Parameters (Weight & PMI) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#EAE7DF] dark:bg-[#2D2D2D] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-sans font-bold tracking-wider uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                Peso estimado:
              </label>
              <span className="text-xs font-bold font-mono text-[#1A1A1A] bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:text-[#F4F1EA] px-2 py-0.5 border border-[#1A1A1A] dark:border-[#F4F1EA]">
                {weight} kg
              </span>
            </div>
            <input
              type="range"
              min="40"
              max="150"
              step="1"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-[#1A1A1A] cursor-pointer h-2 bg-[#F4F1EA] dark:bg-[#1A1A1A] border border-[#1A1A1A]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-sans font-bold tracking-wider uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                Tiempo Post-Mortem:
              </label>
              <span className="text-xs font-bold font-mono text-[#1A1A1A] bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:text-[#F4F1EA] px-2 py-0.5 border border-[#1A1A1A] dark:border-[#F4F1EA]">
                ~{postMortemHours} hrs
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="72"
              step="2"
              value={postMortemHours}
              onChange={(e) => setPostMortemHours(Number(e.target.value))}
              className="w-full accent-[#1A1A1A] cursor-pointer h-2 bg-[#F4F1EA] dark:bg-[#1A1A1A] border border-[#1A1A1A]"
            />
          </div>
        </div>

        {/* Textarea */}
        <div>
          <label
            htmlFor="notas"
            className="block text-xs font-sans font-bold tracking-[0.15em] uppercase text-[#1A1A1A] dark:text-[#F4F1EA] mb-2"
          >
            Notas adicionales del técnico:
          </label>
          <textarea
            id="notas"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej: Livideces marcadas en zona dorsal, edemas prominentes en extremidades inferiores o intervenciones previas..."
            className="w-full p-3.5 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] dark:border-[#EAE7DF] text-[#1A1A1A] dark:text-[#F4F1EA] text-sm font-medium outline-none transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={onSubmit}
          disabled={isLoading}
          id="btn-generar-protocolo"
          className="w-full h-12 bg-[#1A1A1A] hover:bg-[#2D2D2D] active:bg-[#000000] dark:bg-[#F4F1EA] dark:hover:bg-[#FFFFFF] dark:text-[#1A1A1A] text-[#F4F1EA] font-sans font-bold text-xs sm:text-sm uppercase tracking-[0.2em] border border-[#1A1A1A] dark:border-[#F4F1EA] shadow-[3px_3px_0px_#1A1A1A] dark:shadow-[3px_3px_0px_#F4F1EA] transition-all flex items-center justify-center gap-2 cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-[#F4F1EA] dark:border-[#1A1A1A] border-t-transparent rounded-full animate-spin" />
              <span>Analizando Caso con IA...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 fill-current" />
              <span>Generar Protocolo e Informe con IA</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

