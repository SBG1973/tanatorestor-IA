import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Settings, Save, Check, User, Building2, Shield, Sun, Moon, Trash2 } from 'lucide-react';

interface SettingsTabProps {
  settings: AppSettings;
  onSaveSettings: (newSettings: AppSettings) => void;
  onClearHistory: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  onSaveSettings,
  onClearHistory,
}) => {
  const [formState, setFormState] = useState<AppSettings>({ ...settings });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formState);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="pb-4 border-b border-[#1A1A1A]/20">
        <span className="text-[10px] font-sans font-bold tracking-[0.25em] uppercase text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 block mb-1">
          Configuración Global
        </span>
        <h2 className="font-playfair text-2xl font-black uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-2">
          <Settings className="w-6 h-6 text-[#1A1A1A] dark:text-[#F4F1EA]" />
          <span>Ajustes del Sistema y Acreditación</span>
        </h2>
        <p className="text-xs font-newsreader italic text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80 mt-1">
          Personalice los datos de su centro de tanatopraxia y firma para informes automáticos.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] p-6 shadow-[4px_4px_0px_#1A1A1A] space-y-6">
        {/* Technician Name */}
        <div>
          <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA] mb-1.5 flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            Nombre del Técnico Tanatopractor Responsable
          </label>
          <input
            type="text"
            value={formState.technicianName}
            onChange={(e) => setFormState({ ...formState, technicianName: e.target.value })}
            placeholder="Ej: Técnico M. Rodríguez"
            className="w-full p-3 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs font-bold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
          />
        </div>

        {/* Mortuary Facility */}
        <div>
          <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA] mb-1.5 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            Tanatorio / Centro Tanatológico
          </label>
          <input
            type="text"
            value={formState.mortuaryName}
            onChange={(e) => setFormState({ ...formState, mortuaryName: e.target.value })}
            placeholder="Ej: Tanatorio San Pedro"
            className="w-full p-3 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs font-bold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
          />
        </div>

        {/* License Number */}
        <div>
          <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA] mb-1.5 flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            Número de Licencia o Acreditación Profesional
          </label>
          <input
            type="text"
            value={formState.licenseNumber}
            onChange={(e) => setFormState({ ...formState, licenseNumber: e.target.value })}
            placeholder="Ej: TP-84920-ES"
            className="w-full p-3 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs font-bold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
          />
        </div>

        {/* Default Body Weight */}
        <div>
          <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA] mb-1.5 block">
            Peso Predeterminado por Defecto (kg)
          </label>
          <input
            type="number"
            value={formState.defaultWeight}
            onChange={(e) => setFormState({ ...formState, defaultWeight: Number(e.target.value) })}
            className="w-full p-3 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-xs font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
          />
        </div>

        {/* Theme Preference */}
        <div>
          <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA] mb-2 block">
            Tema de Interfaz Clínica
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormState({ ...formState, themeMode: 'light' })}
              className={`p-3 border flex items-center justify-center gap-2 font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                formState.themeMode === 'light'
                  ? 'bg-[#1A1A1A] text-[#F4F1EA] border-[#1A1A1A]'
                  : 'bg-[#F4F1EA] text-[#1A1A1A] border-[#1A1A1A]'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Luz Editorial (Claro)</span>
            </button>

            <button
              type="button"
              onClick={() => setFormState({ ...formState, themeMode: 'dark' })}
              className={`p-3 border flex items-center justify-center gap-2 font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                formState.themeMode === 'dark'
                  ? 'bg-[#1A1A1A] text-[#F4F1EA] border-[#1A1A1A]'
                  : 'bg-[#F4F1EA] text-[#1A1A1A] border-[#1A1A1A]'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Modo Oscuro</span>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#2D2D2D] text-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#1A1A1A] font-sans font-bold text-xs uppercase tracking-[0.2em] border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] transition-all flex items-center justify-center gap-2 cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
        >
          {savedSuccess ? (
            <>
              <Check className="w-4 h-4" />
              <span>Ajustes Guardados con Éxito</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Guardar Configuración</span>
            </>
          )}
        </button>
      </form>

      {/* Danger Zone */}
      <div className="bg-[#F4F1EA] dark:bg-[#222222] border border-[#1A1A1A] p-5 space-y-3 shadow-[2px_2px_0px_#1A1A1A]">
        <h3 className="font-playfair font-bold text-xs uppercase tracking-widest text-[#1A1A1A] dark:text-[#F4F1EA]">
          Mantenimiento de Datos Clínicos
        </h3>
        <p className="text-xs font-newsreader italic text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80">
          Borrar el historial local restablece la lista de expedientes almacenados en el navegador.
        </p>
        <button
          onClick={onClearHistory}
          className="px-4 py-2.5 bg-[#1A1A1A] hover:bg-rose-900 text-[#F4F1EA] font-sans font-bold text-[10px] uppercase tracking-[0.15em] border border-[#1A1A1A] flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Restablecer Historial de Expedientes</span>
        </button>
      </div>
    </div>
  );
};

