export type ConditionType =
  | 'estandar'
  | 'ictericia'
  | 'autopsia'
  | 'trauma'
  | 'descomposicion'
  | 'edema'
  | 'deshidratacion'
  | 'donante';

export interface ProtocolResult {
  title: string;
  diagnosticSummary: string;
  chemicalRecommendation: string;
  recommendedVolume: string;
  dilutionFormula: string;
  injectionRoute: string;
  pressureSetting: string;
  steps: string[];
  cosmeticAndRestoration: string;
  safetyWarnings: string[];
  formalReportTemplate: string;
}

export interface ProtocolCaseRecord {
  id: string;
  caseNumber: string;
  date: string;
  deceasedName?: string;
  condition: ConditionType;
  conditionLabel: string;
  weight: number;
  postMortemHours: number;
  technicianName: string;
  mortuaryFacility?: string;
  notes: string;
  protocol: ProtocolResult;
  status: 'Borrador' | 'En Proceso' | 'Completado' | 'Archivado';
  completedSteps: number[];
  createdAt: number;
}

export interface AppSettings {
  technicianName: string;
  mortuaryName: string;
  licenseNumber: string;
  defaultWeight: number;
  useAiStream: boolean;
  themeMode: 'light' | 'dark' | 'clinical';
  autoSaveCases: boolean;
}
