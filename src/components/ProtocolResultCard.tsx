import React, { useState } from 'react';
import { ProtocolResult } from '../types';
import {
  Sparkles,
  FlaskConical,
  Check,
  Syringe,
  Gauge,
  AlertTriangle,
  Palette,
  FileCheck2,
  Copy,
  Save,
  CheckCircle2,
  ListTodo
} from 'lucide-react';

interface ProtocolResultCardProps {
  protocol: ProtocolResult;
  isAiGenerated?: boolean;
  onSaveCase: () => void;
  onOpenFormalReport: () => void;
  isSaved?: boolean;
}

export const ProtocolResultCard: React.FC<ProtocolResultCardProps> = ({
  protocol,
  isAiGenerated = true,
  onSaveCase,
  onOpenFormalReport,
  isSaved = false,
}) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const toggleStep = (index: number) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter((i) => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const handleCopy = () => {
    const textToCopy = `${protocol.title}\n\nRESUMEN DIAGNÓSTICO:\n${protocol.diagnosticSummary}\n\nFÓRMULA Y QUÍMICOS:\n- Recomendado: ${protocol.chemicalRecommendation}\n- Volumen Total: ${protocol.recommendedVolume}\n- Dilución: ${protocol.dilutionFormula}\n- Vía: ${protocol.injectionRoute}\n- Presión: ${protocol.pressureSetting}\n\nPASOS DEL PROTOCOLO:\n${protocol.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nTANATOESTÉTICA:\n${protocol.cosmeticAndRestoration}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const progressPercent = Math.round(
    (completedSteps.length / (protocol.steps.length || 1)) * 100
  );

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[4px_4px_0px_#1A1A1A] transition-all duration-300 animate-fadeIn">
      {/* Top Editorial Banner */}
      <div className="bg-[#EAE7DF] dark:bg-[#2D2D2D] p-4 border-b border-[#1A1A1A] dark:border-[#EAE7DF] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
          <h3 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-[#F4F1EA]">
            Protocolo Clínico Recomendado
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {isAiGenerated && (
            <span className="px-2.5 py-0.5 bg-[#1A1A1A] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] text-[9px] font-sans font-bold uppercase tracking-[0.2em] border border-[#1A1A1A]">
              GEMINI AI INSIGHT
            </span>
          )}
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Title & Summary */}
        <div>
          <h2 className="font-playfair text-xl sm:text-2xl font-black uppercase text-[#1A1A1A] dark:text-[#F4F1EA] leading-tight">
            {protocol.title}
          </h2>
          <p className="text-xs sm:text-sm font-newsreader italic text-[#1A1A1A]/90 dark:text-[#F4F1EA]/90 mt-3 leading-relaxed bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
            {protocol.diagnosticSummary}
          </p>
        </div>

        {/* Chemical & Volume Technical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] mb-1">
              <FlaskConical className="w-4 h-4" />
              <span className="text-[10px] font-sans uppercase font-bold tracking-[0.15em]">Químico Recomendado</span>
            </div>
            <p className="text-sm font-bold text-[#1A1A1A] dark:text-[#F4F1EA]">
              {protocol.chemicalRecommendation}
            </p>
          </div>

          <div className="bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] mb-1">
              <Syringe className="w-4 h-4" />
              <span className="text-[10px] font-sans uppercase font-bold tracking-[0.15em]">Volumen y Dilución</span>
            </div>
            <p className="text-sm font-bold text-[#1A1A1A] dark:text-[#F4F1EA]">
              {protocol.recommendedVolume}
            </p>
            <p className="text-xs font-mono text-[#1A1A1A]/70 dark:text-[#F4F1EA]/70 mt-0.5">
              {protocol.dilutionFormula}
            </p>
          </div>

          <div className="bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] mb-1">
              <Syringe className="w-4 h-4" />
              <span className="text-[10px] font-sans uppercase font-bold tracking-[0.15em]">Vía de Acceso Vascular</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F4F1EA]">
              {protocol.injectionRoute}
            </p>
          </div>

          <div className="bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF]">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] mb-1">
              <Gauge className="w-4 h-4" />
              <span className="text-[10px] font-sans uppercase font-bold tracking-[0.15em]">Parámetros de Bomba</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F4F1EA]">
              {protocol.pressureSetting}
            </p>
          </div>
        </div>

        {/* Step-by-step Interactive Checklist */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/20 pb-2">
            <div className="flex items-center gap-2">
              <ListTodo className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
              <h3 className="font-playfair font-bold text-base uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
                Pasos del Protocolo Clínico
              </h3>
            </div>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#1A1A1A] bg-[#EAE7DF] dark:bg-[#2A2A2A] dark:text-[#F4F1EA] px-2.5 py-1 border border-[#1A1A1A]">
              {completedSteps.length} / {protocol.steps.length} ({progressPercent}%)
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-[#EAE7DF] dark:bg-[#2A2A2A] h-2 border border-[#1A1A1A] overflow-hidden">
            <div
              className="bg-[#1A1A1A] dark:bg-[#F4F1EA] h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <ul className="space-y-2.5">
            {protocol.steps.map((step, idx) => {
              const isChecked = completedSteps.includes(idx);
              return (
                <li
                  key={idx}
                  onClick={() => toggleStep(idx)}
                  className={`flex items-start gap-3 p-3.5 border transition-all cursor-pointer select-none ${
                    isChecked
                      ? 'bg-[#EAE7DF] dark:bg-[#2D2D2D] border-[#1A1A1A] text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60'
                      : 'bg-[#FFFFFF] dark:bg-[#2A2A2A] border-[#1A1A1A] hover:bg-[#F4F1EA] text-[#1A1A1A] dark:text-[#F4F1EA]'
                  }`}
                >
                  <div
                    className={`mt-0.5 min-w-[20px] h-5 w-5 border border-[#1A1A1A] flex items-center justify-center transition-colors font-mono text-xs font-bold ${
                      isChecked
                        ? 'bg-[#1A1A1A] text-[#F4F1EA]'
                        : 'bg-[#FFFFFF] text-[#1A1A1A]'
                    }`}
                  >
                    {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                  </div>
                  <span
                    className={`text-xs sm:text-sm leading-snug font-medium ${
                      isChecked ? 'line-through opacity-70' : ''
                    }`}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Tanatoestética and Restoration */}
        <div className="bg-[#EAE7DF] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF] space-y-1.5">
          <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] font-sans font-bold text-[10px] uppercase tracking-[0.15em]">
            <Palette className="w-4 h-4" />
            <span>Guía de Tanatoestética y Cosmetología</span>
          </div>
          <p className="text-xs sm:text-sm text-[#1A1A1A] dark:text-[#F4F1EA] leading-relaxed font-newsreader">
            {protocol.cosmeticAndRestoration}
          </p>
        </div>

        {/* Safety Warnings */}
        {protocol.safetyWarnings && protocol.safetyWarnings.length > 0 && (
          <div className="bg-[#F4F1EA] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] space-y-2">
            <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#F4F1EA] font-sans font-bold text-[10px] uppercase tracking-[0.15em]">
              <AlertTriangle className="w-4 h-4" />
              <span>Advertencias de Bioseguridad y Riesgos</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-xs text-[#1A1A1A] dark:text-[#F4F1EA]">
              {protocol.safetyWarnings.map((warning, wIdx) => (
                <li key={wIdx}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons Toolbar */}
        <div className="pt-4 border-t border-[#1A1A1A]/20 flex flex-wrap gap-3">
          <button
            onClick={onSaveCase}
            disabled={isSaved}
            className={`flex-1 min-w-[130px] py-3 px-4 font-sans font-bold text-xs uppercase tracking-[0.15em] border border-[#1A1A1A] flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isSaved
                ? 'bg-[#EAE7DF] text-[#1A1A1A]/50 border-[#1A1A1A]/30 cursor-default'
                : 'bg-[#1A1A1A] text-[#F4F1EA] hover:bg-[#2D2D2D] shadow-[2px_2px_0px_#1A1A1A] active:translate-x-[1px] active:translate-y-[1px]'
            }`}
          >
            {isSaved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Guardado' : 'Guardar Caso'}</span>
          </button>

          <button
            onClick={onOpenFormalReport}
            className="flex-1 min-w-[130px] py-3 px-4 bg-[#FFFFFF] hover:bg-[#F4F1EA] text-[#1A1A1A] dark:bg-[#1A1A1A] dark:text-[#F4F1EA] font-sans font-bold text-xs uppercase tracking-[0.15em] border border-[#1A1A1A] flex items-center justify-center gap-2 shadow-[2px_2px_0px_#1A1A1A] transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Ver Informe Formal</span>
          </button>

          <button
            onClick={handleCopy}
            className="py-3 px-4 bg-[#EAE7DF] hover:bg-[#FFFFFF] text-[#1A1A1A] font-sans font-bold text-xs uppercase tracking-[0.15em] border border-[#1A1A1A] flex items-center justify-center gap-2 transition-all cursor-pointer"
            title="Copiar texto al portapapeles"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

