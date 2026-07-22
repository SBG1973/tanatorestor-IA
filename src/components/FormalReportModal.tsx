import React from 'react';
import { ProtocolCaseRecord, ProtocolResult } from '../types';
import { X, Printer, ShieldCheck, FileText } from 'lucide-react';

interface FormalReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseRecord?: ProtocolCaseRecord | null;
  protocol?: ProtocolResult | null;
  technicianName: string;
  mortuaryName: string;
  licenseNumber: string;
}

export const FormalReportModal: React.FC<FormalReportModalProps> = ({
  isOpen,
  onClose,
  caseRecord,
  protocol,
  technicianName,
  mortuaryName,
  licenseNumber,
}) => {
  if (!isOpen) return null;

  const currentProtocol = caseRecord ? caseRecord.protocol : protocol;
  if (!currentProtocol) return null;

  const dateStr = caseRecord?.date || new Date().toLocaleDateString('es-ES');
  const caseNo = caseRecord?.caseNumber || `TANA-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1A1A]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FFFFFF] text-[#1A1A1A] w-full max-w-3xl max-h-[92vh] flex flex-col shadow-[8px_8px_0px_#000000] overflow-hidden border-2 border-[#1A1A1A]">
        {/* Modal Header */}
        <div className="bg-[#1A1A1A] text-[#F4F1EA] p-4 flex items-center justify-between border-b border-[#1A1A1A] print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#F4F1EA]" />
            <h3 className="font-playfair font-bold text-sm sm:text-base uppercase tracking-wider">
              Informe Tanatológico Oficial (Vista Previa)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-[#F4F1EA] text-[#1A1A1A] hover:bg-[#EAE7DF] font-sans font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#2D2D2D] text-[#F4F1EA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 print:p-0 print:overflow-visible text-[#1A1A1A] bg-[#FFFFFF]">
          {/* Official Letterhead */}
          <div className="border-b-2 border-[#1A1A1A] pb-4 flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1A1A1A] text-[#F4F1EA] border border-[#1A1A1A] flex items-center justify-center font-playfair font-black text-base">
                  TA
                </div>
                <div>
                  <h1 className="font-playfair font-black text-xl uppercase leading-none text-[#1A1A1A]">
                    {mortuaryName}
                  </h1>
                  <p className="text-xs font-sans font-bold tracking-widest uppercase text-[#1A1A1A]/70 mt-1">
                    Departamento de Tanatopraxia y Preservación Clínica
                  </p>
                </div>
              </div>
            </div>

            <div className="text-right text-xs font-mono">
              <p className="font-bold text-[#1A1A1A]">{caseNo}</p>
              <p className="text-[#1A1A1A]/70">Fecha: {dateStr}</p>
              <p className="font-sans font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A] bg-[#EAE7DF] px-2 py-0.5 border border-[#1A1A1A] inline-block mt-1">
                COMPLETADO
              </p>
            </div>
          </div>

          <div className="text-center py-3 bg-[#F4F1EA] border border-[#1A1A1A]">
            <h2 className="font-playfair font-black text-base uppercase tracking-wider text-[#1A1A1A]">
              INFORME TÉCNICO DE PRESERVACIÓN Y TANATOESTÉTICA
            </h2>
            <p className="text-xs font-newsreader italic text-[#1A1A1A]/80 mt-0.5">
              Certificación de preservación vascular e higiene mortuoria
            </p>
          </div>

          {/* Case Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F4F1EA] p-4 border border-[#1A1A1A] text-xs">
            <div>
              <span className="text-[#1A1A1A]/60 block text-[9px] font-sans font-bold uppercase tracking-widest">Diagnóstico:</span>
              <span className="font-playfair font-bold text-[#1A1A1A] uppercase">{currentProtocol.title}</span>
            </div>
            <div>
              <span className="text-[#1A1A1A]/60 block text-[9px] font-sans font-bold uppercase tracking-widest">Técnico Responsable:</span>
              <span className="font-bold text-[#1A1A1A]">{caseRecord?.technicianName || technicianName}</span>
            </div>
            <div>
              <span className="text-[#1A1A1A]/60 block text-[9px] font-sans font-bold uppercase tracking-widest">Licencia/Acreditación:</span>
              <span className="font-mono font-bold text-[#1A1A1A]">{licenseNumber}</span>
            </div>
            <div>
              <span className="text-[#1A1A1A]/60 block text-[9px] font-sans font-bold uppercase tracking-widest">Parámetros Somáticos:</span>
              <span className="font-bold text-[#1A1A1A]">
                {caseRecord?.weight || 72} kg | ~{caseRecord?.postMortemHours || 12}h PM
              </span>
            </div>
          </div>

          {/* Clinical Protocol Details */}
          <div className="space-y-5 text-xs sm:text-sm">
            <div>
              <h3 className="font-playfair font-bold text-sm text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 uppercase tracking-wide">
                1. Evaluación Clínica y Diagnóstico
              </h3>
              <p className="mt-2 text-[#1A1A1A] font-newsreader italic leading-relaxed bg-[#F4F1EA] p-3 border border-[#1A1A1A]/40">
                {currentProtocol.diagnosticSummary}
              </p>
            </div>

            <div>
              <h3 className="font-playfair font-bold text-sm text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 uppercase tracking-wide">
                2. Formulación Química e Inyección Arterial
              </h3>
              <ul className="mt-2 space-y-1.5 text-[#1A1A1A] font-sans text-xs">
                <li><strong className="uppercase font-bold">Mezcla Recomendada:</strong> {currentProtocol.chemicalRecommendation}</li>
                <li><strong className="uppercase font-bold">Volumen Total Inyectado:</strong> {currentProtocol.recommendedVolume}</li>
                <li><strong className="uppercase font-bold">Dilución:</strong> {currentProtocol.dilutionFormula}</li>
                <li><strong className="uppercase font-bold">Acceso Vascular:</strong> {currentProtocol.injectionRoute}</li>
                <li><strong className="uppercase font-bold">Ajuste de Bomba:</strong> {currentProtocol.pressureSetting}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-playfair font-bold text-sm text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 uppercase tracking-wide">
                3. Procedimiento y Checklist Ejecutado
              </h3>
              <ol className="mt-2 list-decimal list-inside space-y-1 text-[#1A1A1A]">
                {currentProtocol.steps.map((s, i) => (
                  <li key={i} className="font-sans text-xs">{s}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-playfair font-bold text-sm text-[#1A1A1A] border-b border-[#1A1A1A] pb-1 uppercase tracking-wide">
                4. Acondicionamiento Tanatoestético
              </h3>
              <p className="mt-2 text-[#1A1A1A] font-newsreader text-xs leading-relaxed">
                {currentProtocol.cosmeticAndRestoration}
              </p>
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="pt-8 border-t-2 border-[#1A1A1A] grid grid-cols-2 gap-8 text-xs">
            <div className="text-center pt-8 border-t border-[#1A1A1A]">
              <p className="font-playfair font-bold text-sm uppercase text-[#1A1A1A]">{caseRecord?.technicianName || technicianName}</p>
              <p className="font-sans font-bold text-[10px] uppercase tracking-wider text-[#1A1A1A]/70">Tanatopractor / Firma Autorizada</p>
              <p className="font-mono text-[10px] text-[#1A1A1A]/60 mt-0.5">Lic: {licenseNumber}</p>
            </div>

            <div className="text-center pt-8 border-t border-[#1A1A1A] flex flex-col items-center justify-center">
              <div className="flex items-center gap-1.5 text-[#1A1A1A] font-sans font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Sello de Conformidad Clínica</span>
              </div>
              <p className="font-mono text-[10px] text-[#1A1A1A]/60 mt-1">
                Certificación Generada por TanaAssist AI - {dateStr}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#EAE7DF] p-4 border-t border-[#1A1A1A] flex justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#F4F1EA] text-[#1A1A1A] font-sans font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-[#F4F1EA] font-sans font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] flex items-center gap-1.5 transition-colors cursor-pointer shadow-[2px_2px_0px_#1A1A1A]"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Documento</span>
          </button>
        </div>
      </div>
    </div>
  );
};

