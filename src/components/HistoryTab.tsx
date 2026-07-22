import React, { useState } from 'react';
import { ProtocolCaseRecord, ConditionType } from '../types';
import { CONDITION_OPTIONS } from '../data/defaults';
import {
  Search,
  Filter,
  FileText,
  Calendar,
  CheckCircle2,
  Trash2,
  Eye,
  Plus,
  User,
  Scale
} from 'lucide-react';

interface HistoryTabProps {
  cases: ProtocolCaseRecord[];
  onSelectCase: (c: ProtocolCaseRecord) => void;
  onDeleteCase: (id: string) => void;
  onUpdateStatus: (id: string, status: ProtocolCaseRecord['status']) => void;
  onNewCaseClick: () => void;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({
  cases,
  onSelectCase,
  onDeleteCase,
  onUpdateStatus,
  onNewCaseClick,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCondition, setFilterCondition] = useState<string>('all');

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.conditionLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.deceasedName && c.deceasedName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCondition = filterCondition === 'all' || c.condition === filterCondition;

    return matchesSearch && matchesCondition;
  });

  const completedCount = cases.filter((c) => c.status === 'Completado').length;
  const inProgressCount = cases.filter((c) => c.status === 'En Proceso').length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1A1A1A]/20">
        <div>
          <span className="text-[10px] font-sans font-bold tracking-[0.25em] uppercase text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 block mb-1">
            Registro Clínico de Expedientes
          </span>
          <h2 className="font-playfair text-2xl font-black uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
            Historial de Casos e Informes
          </h2>
        </div>

        <button
          onClick={onNewCaseClick}
          className="px-4 py-3 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] font-sans font-bold text-xs uppercase tracking-[0.15em] border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] transition-all flex items-center gap-1.5 cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Protocolo</span>
        </button>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#FFFFFF] dark:bg-[#222222] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[2px_2px_0px_#1A1A1A]">
          <span className="text-[10px] font-sans font-bold tracking-widest text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 uppercase block">Total Casos</span>
          <span className="font-playfair text-2xl font-black text-[#1A1A1A] dark:text-[#F4F1EA] mt-1 block">{cases.length}</span>
        </div>
        <div className="bg-[#FFFFFF] dark:bg-[#222222] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[2px_2px_0px_#1A1A1A]">
          <span className="text-[10px] font-sans font-bold tracking-widest text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 uppercase block">Completados</span>
          <span className="font-playfair text-2xl font-black text-[#1A1A1A] dark:text-[#F4F1EA] mt-1 block">{completedCount}</span>
        </div>
        <div className="bg-[#FFFFFF] dark:bg-[#222222] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[2px_2px_0px_#1A1A1A]">
          <span className="text-[10px] font-sans font-bold tracking-widest text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 uppercase block">En Proceso</span>
          <span className="font-playfair text-2xl font-black text-[#1A1A1A] dark:text-[#F4F1EA] mt-1 block">{inProgressCount}</span>
        </div>
        <div className="bg-[#FFFFFF] dark:bg-[#222222] p-4 border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[2px_2px_0px_#1A1A1A]">
          <span className="text-[10px] font-sans font-bold tracking-widest text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 uppercase block">Acreditación</span>
          <span className="text-xs font-sans font-bold tracking-wide uppercase text-[#1A1A1A] dark:text-[#F4F1EA] mt-2 block truncate">Validado IA</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#FFFFFF] dark:bg-[#222222] p-3.5 border border-[#1A1A1A] dark:border-[#EAE7DF] shadow-[2px_2px_0px_#1A1A1A] flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#1A1A1A]/50 dark:text-[#F4F1EA]/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por expediente, notas o diagnóstico..."
            className="w-full pl-9 pr-3 py-2 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60" />
          <select
            value={filterCondition}
            onChange={(e) => setFilterCondition(e.target.value)}
            className="py-2 px-3 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs font-sans font-bold uppercase text-[#1A1A1A] dark:text-[#F4F1EA] outline-none cursor-pointer"
          >
            <option value="all">Todas las condiciones</option>
            {CONDITION_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Case List */}
      {filteredCases.length === 0 ? (
        <div className="bg-[#FFFFFF] dark:bg-[#222222] border border-dashed border-[#1A1A1A] p-8 text-center text-[#1A1A1A]/70 space-y-2">
          <FileText className="w-10 h-10 mx-auto text-[#1A1A1A]/40" />
          <p className="font-playfair font-bold text-base uppercase">No se encontraron expedientes</p>
          <p className="text-xs font-newsreader italic">Pruebe ajustando los términos de búsqueda o cree un nuevo protocolo.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCases.map((c) => {
            const stepsDone = c.completedSteps ? c.completedSteps.length : 0;
            const totalSteps = c.protocol?.steps?.length || 1;
            const percent = Math.round((stepsDone / totalSteps) * 100);

            return (
              <div
                key={c.id}
                className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] p-5 shadow-[3px_3px_0px_#1A1A1A] hover:bg-[#F4F1EA]/50 transition-all space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#1A1A1A]/20 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-playfair font-bold text-base uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
                        {c.caseNumber}
                      </span>
                      <span className="text-[9px] px-2 py-0.5 font-sans font-bold uppercase tracking-wider bg-[#EAE7DF] text-[#1A1A1A] border border-[#1A1A1A]">
                        {c.conditionLabel}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[#1A1A1A]/70 dark:text-[#F4F1EA]/70 mt-1 flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {c.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {c.technicianName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Scale className="w-3 h-3" />
                        {c.weight} kg
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) => onUpdateStatus(c.id, e.target.value as ProtocolCaseRecord['status'])}
                      className="text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 border border-[#1A1A1A] bg-[#EAE7DF] text-[#1A1A1A] outline-none cursor-pointer"
                    >
                      <option value="En Proceso">En Proceso</option>
                      <option value="Completado">Completado</option>
                      <option value="Archivado">Archivado</option>
                    </select>
                  </div>
                </div>

                {/* Case Protocol Summary */}
                <div className="text-xs text-[#1A1A1A] dark:text-[#F4F1EA] bg-[#F4F1EA] dark:bg-[#2A2A2A] p-3 border border-[#1A1A1A]/40">
                  <p className="font-playfair font-bold text-sm uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
                    {c.protocol.title}
                  </p>
                  <p className="font-newsreader italic text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80 mt-1 line-clamp-2">
                    {c.notes ? `Observaciones: ${c.notes}` : c.protocol.diagnosticSummary}
                  </p>
                </div>

                {/* Step Progress & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#F4F1EA]/70">
                    <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                    <span>Progreso: {percent}% ({stepsDone}/{totalSteps} pasos)</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectCase(c)}
                      className="px-3.5 py-1.5 bg-[#1A1A1A] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] font-sans font-bold text-[10px] uppercase tracking-[0.15em] border border-[#1A1A1A] flex items-center gap-1.5 transition-all cursor-pointer shadow-[2px_2px_0px_#1A1A1A] active:translate-x-[1px] active:translate-y-[1px]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Abrir Expediente</span>
                    </button>

                    <button
                      onClick={() => onDeleteCase(c.id)}
                      className="p-1.5 text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#EAE7DF] border border-transparent hover:border-[#1A1A1A] transition-colors cursor-pointer"
                      title="Eliminar caso"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

