import React, { useState, useEffect } from 'react';
import { ConditionType, ProtocolResult, ProtocolCaseRecord, AppSettings } from './types';
import { CONDITION_OPTIONS, DEFAULT_SETTINGS, INITIAL_HISTORIAL_CASES } from './data/defaults';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { ProtocolForm } from './components/ProtocolForm';
import { ProtocolResultCard } from './components/ProtocolResultCard';
import { HistoryTab } from './components/HistoryTab';
import { ChemicalCalculatorTab } from './components/ChemicalCalculatorTab';
import { SettingsTab } from './components/SettingsTab';
import { FormalReportModal } from './components/FormalReportModal';
import { Stethoscope, AlertCircle, FilePlus2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('protocolos');

  // Form Inputs
  const [condition, setCondition] = useState<ConditionType>('estandar');
  const [notes, setNotes] = useState<string>('');
  const [weight, setWeight] = useState<number>(72);
  const [postMortemHours, setPostMortemHours] = useState<number>(12);

  // AI Protocol Output
  const [currentProtocol, setCurrentProtocol] = useState<ProtocolResult | null>(null);
  const [isAiGenerated, setIsAiGenerated] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCurrentSaved, setIsCurrentSaved] = useState<boolean>(false);

  // Settings & Cases Persistence
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('tana_assist_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [cases, setCases] = useState<ProtocolCaseRecord[]>(() => {
    const saved = localStorage.getItem('tana_assist_cases');
    return saved ? JSON.parse(saved) : INITIAL_HISTORIAL_CASES;
  });

  // Formal Report Modal
  const [reportModalOpen, setReportModalOpen] = useState<boolean>(false);
  const [selectedCaseRecord, setSelectedCaseRecord] = useState<ProtocolCaseRecord | null>(null);

  // Save Settings to LocalStorage
  useEffect(() => {
    localStorage.setItem('tana_assist_settings', JSON.stringify(settings));
    if (settings.themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // Save Cases to LocalStorage
  useEffect(() => {
    localStorage.setItem('tana_assist_cases', JSON.stringify(cases));
  }, [cases]);

  // Generate Protocol Action
  const handleGenerateProtocol = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setIsCurrentSaved(false);

    try {
      const response = await fetch('/api/generate-protocol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          condition,
          notes,
          weight,
          postMortemHours,
          technicianName: settings.technicianName,
          mortuaryName: settings.mortuaryName,
        }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        setCurrentProtocol(data.data);
        setIsAiGenerated(!!data.isAiGenerated);
        if (data.errorNotice) {
          console.warn('AI Notice:', data.errorNotice);
        }
      } else {
        throw new Error('No se pudo generar el protocolo.');
      }
    } catch (err: any) {
      console.error('API Error:', err);
      setErrorMessage(err.message || 'Error al comunicarse con el servidor AI.');
    } finally {
      setIsLoading(false);
    }
  };

  // Save Case to History
  const handleSaveCase = () => {
    if (!currentProtocol) return;

    const matchedCondition = CONDITION_OPTIONS.find((c) => c.value === condition);
    const newCaseNumber = `TANA-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const newRecord: ProtocolCaseRecord = {
      id: `case-${Date.now()}`,
      caseNumber: newCaseNumber,
      date: new Date().toLocaleDateString('es-ES'),
      condition,
      conditionLabel: matchedCondition ? matchedCondition.label : condition,
      weight,
      postMortemHours,
      technicianName: settings.technicianName,
      mortuaryFacility: settings.mortuaryName,
      notes,
      protocol: currentProtocol,
      status: 'En Proceso',
      completedSteps: [],
      createdAt: Date.now(),
    };

    setCases([newRecord, ...cases]);
    setIsCurrentSaved(true);
  };

  // Delete Case
  const handleDeleteCase = (id: string) => {
    setCases(cases.filter((c) => c.id !== id));
  };

  // Update Status
  const handleUpdateStatus = (id: string, status: ProtocolCaseRecord['status']) => {
    setCases(
      cases.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  // Select Case to Open
  const handleOpenCaseModal = (c: ProtocolCaseRecord) => {
    setSelectedCaseRecord(c);
    setReportModalOpen(true);
  };

  const handleOpenActiveReport = () => {
    setSelectedCaseRecord(null);
    setReportModalOpen(true);
  };

  const handleClearHistory = () => {
    if (window.confirm('¿Está seguro de que desea restablecer el historial de expedientes?')) {
      setCases([]);
      localStorage.removeItem('tana_assist_cases');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#F4F1EA] pb-28 font-sans selection:bg-[#1A1A1A] selection:text-[#F4F1EA] transition-colors">
      {/* Top Bar Header */}
      <Header
        technicianName={settings.technicianName}
        mortuaryName={settings.mortuaryName}
        onOpenSettings={() => setActiveTab('ajustes')}
      />

      {/* Main Workspace Container */}
      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        {activeTab === 'protocolos' && (
          <div className="space-y-6">
            {/* Primary Form */}
            <ProtocolForm
              condition={condition}
              setCondition={setCondition}
              notes={notes}
              setNotes={setNotes}
              weight={weight}
              setWeight={setWeight}
              postMortemHours={postMortemHours}
              setPostMortemHours={setPostMortemHours}
              onSubmit={handleGenerateProtocol}
              isLoading={isLoading}
            />

            {/* Error banner if any */}
            {errorMessage && (
              <div className="p-4 bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] flex items-center gap-3 text-[#1A1A1A] dark:text-[#F4F1EA] text-xs sm:text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="font-sans font-bold">{errorMessage}</span>
              </div>
            )}

            {/* Result Protocol Card */}
            {currentProtocol ? (
              <ProtocolResultCard
                protocol={currentProtocol}
                isAiGenerated={isAiGenerated}
                onSaveCase={handleSaveCase}
                onOpenFormalReport={handleOpenActiveReport}
                isSaved={isCurrentSaved}
              />
            ) : (
              /* Placeholder Card */
              <div className="border-2 border-dashed border-[#1A1A1A] bg-[#FFFFFF] dark:bg-[#222222] p-8 sm:p-12 flex flex-col items-center justify-center text-center shadow-[4px_4px_0px_#1A1A1A] transition-all">
                <div className="w-16 h-16 border border-[#1A1A1A] bg-[#EAE7DF] dark:bg-[#2A2A2A] flex items-center justify-center mb-4">
                  <Stethoscope className="w-8 h-8 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                </div>
                <h3 className="font-playfair font-black text-base uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
                  Esperando Parámetros Clínicos
                </h3>
                <p className="font-newsreader italic text-xs sm:text-sm text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80 max-w-sm mt-1">
                  Complete los campos superiores para recibir una recomendación clínica detallada e informe de tanatopraxia.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'historial' && (
          <HistoryTab
            cases={cases}
            onSelectCase={handleOpenCaseModal}
            onDeleteCase={handleDeleteCase}
            onUpdateStatus={handleUpdateStatus}
            onNewCaseClick={() => setActiveTab('protocolos')}
          />
        )}

        {activeTab === 'calculadora' && <ChemicalCalculatorTab />}

        {activeTab === 'ajustes' && (
          <SettingsTab
            settings={settings}
            onSaveSettings={setSettings}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      {/* Formal Printable Report Modal */}
      <FormalReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        caseRecord={selectedCaseRecord}
        protocol={currentProtocol}
        technicianName={settings.technicianName}
        mortuaryName={settings.mortuaryName}
        licenseNumber={settings.licenseNumber}
      />

      {/* Bottom Floating Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCasesCount={cases.length}
      />
    </div>
  );
}
