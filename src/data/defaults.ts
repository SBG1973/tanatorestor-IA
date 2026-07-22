import { AppSettings, ConditionType, ProtocolCaseRecord } from '../types';

export const CONDITION_OPTIONS: { value: ConditionType; label: string; icon: string; description: string }[] = [
  {
    value: 'estandar',
    label: 'Preservación estándar / Caso normal',
    icon: 'CheckCircle2',
    description: 'Sin condiciones patológicas o traumatismos severos'
  },
  {
    value: 'ictericia',
    label: 'Ictericia (Piel amarillenta)',
    icon: 'AlertTriangle',
    description: 'Elevada bilirrubina en sangre; requiere baja concentración y tinte activo'
  },
  {
    value: 'autopsia',
    label: 'Cuerpo con autopsia previa',
    icon: 'FileText',
    description: 'Apertura toracoabdominal o craneal; inyección por segmentos de 6 vías'
  },
  {
    value: 'trauma',
    label: 'Restauración por traumatismo',
    icon: 'Activity',
    description: 'Lesiones tisulares u óseas; requiere fijación alta y ceras tanatológicas'
  },
  {
    value: 'descomposicion',
    label: 'Descomposición / Caso tardío',
    icon: 'Skull',
    description: 'Fase de autólisis o decoloración verde abdominal; hiperfijación requerida'
  },
  {
    value: 'edema',
    label: 'Edematización / Anasarca',
    icon: 'Droplets',
    description: 'Exceso de agua en tejidos; requiere soluciones hipertónicas hiperdeshidratantes'
  },
  {
    value: 'deshidratacion',
    label: 'Deshidratación / Caquexia',
    icon: 'Sparkles',
    description: 'Pérdida severa de volumen tisular; requiere fluidos humectantes y restauradores'
  },
  {
    value: 'donante',
    label: 'Donación de órganos / Tejidos',
    icon: 'HeartHandshake',
    description: 'Intervención vascular previa; exige ligaduras y drenajes aislados'
  }
];

export const DEFAULT_SETTINGS: AppSettings = {
  technicianName: 'Técnico Tanatopractor M. R.',
  mortuaryName: 'Tanatorio y Centro de Tanatopraxia San Pedro',
  licenseNumber: 'TP-84920-ES',
  defaultWeight: 72,
  useAiStream: true,
  themeMode: 'light',
  autoSaveCases: true
};

export const INITIAL_HISTORIAL_CASES: ProtocolCaseRecord[] = [
  {
    id: 'case-2026-001',
    caseNumber: 'TANA-2026-089',
    date: '2026-07-20',
    deceasedName: 'Caso Anonimizado #089',
    condition: 'ictericia',
    conditionLabel: 'Ictericia (Piel amarillenta)',
    weight: 68,
    postMortemHours: 14,
    technicianName: 'Técnico M. R.',
    mortuaryFacility: 'Tanatorio San Pedro',
    notes: 'Livideces marcadas en zona dorsal y decoloración amarillenta en escleróticas y región facial.',
    status: 'Completado',
    completedSteps: [0, 1, 2, 3, 4, 5],
    createdAt: Date.now() - 172800000, // 2 days ago
    protocol: {
      title: 'Protocolo Especial para Ictericia (Hiperbilirrubinemia)',
      diagnosticSummary: 'Elevación de bilirrubina plasmática. Riesgo alto de reacción fotoquímica a biliverdina si se utiliza formaldehído estándar.',
      chemicalRecommendation: 'Fluido de bajo índice (0.5% - 1.0%) con Glutaraldehído + Tinte activo neutralizador (Eritrosina)',
      recommendedVolume: '8.2 Litros de solución total',
      dilutionFormula: '120 ml de fluido de bajo índice + 3.8 L de agua tibia desmineralizada + 60 ml de acondicionador vascular',
      injectionRoute: 'Inyección femoral o carotídea con drenaje venoso continuo y controlado',
      pressureSetting: 'Presión baja (8 - 12 PSI), flujo suave con pulsación intercalada',
      steps: [
        'Realizar lavado de pre-inyección arterial con acondicionador vascular sin formaldehído.',
        'Preparar la mezcla arterial primaria con fluido de bajo grado y tinte activo para ictericia.',
        'Inyectar solución tibia comenzando con drenaje venoso intermitente por yugular.',
        'Supervisar continuamente el tono cutáneo facial y lechos ungueales.',
        'Aspiración de cavidades torácica y abdominal 2 horas después de la perfusión arterial.',
        'Inyección cavitaria con 2 botes de fluido concentrado de cavidad.'
      ],
      cosmeticAndRestoration: 'Aplicar crema masajeadora humectante y base tanatoestética melocotón.',
      safetyWarnings: [
        'Evitar formaldehídos concentrados de alto índice en la mezcla arterial primaria.',
        'Usar guantes de nitrilo reforzados y protección ocular.'
      ],
      formalReportTemplate: '### INFORME TANATOLÓGICO COMPLETADO - CASO #089\nPre-inyección y perfusión realizada con éxito. Sin evidencia de biliverdina.'
    }
  },
  {
    id: 'case-2026-002',
    caseNumber: 'TANA-2026-088',
    date: '2026-07-18',
    deceasedName: 'Caso #088 (Traumatismo)',
    condition: 'trauma',
    conditionLabel: 'Restauración por traumatismo',
    weight: 75,
    postMortemHours: 8,
    technicianName: 'Técnico M. R.',
    mortuaryFacility: 'Tanatorio San Pedro',
    notes: 'Fractura malar izquierda con pequeña laceración temporal y equimosis periorbitaria.',
    status: 'Completado',
    completedSteps: [0, 1, 2, 3, 4, 5],
    createdAt: Date.now() - 345600000, // 4 days ago
    protocol: {
      title: 'Protocolo de Restauración y Reconstrucción por Traumatismo',
      diagnosticSummary: 'Fijación tisular intensa con reconstrucción estructural facial mediante cera y sellado hermético.',
      chemicalRecommendation: 'Fluido arterial fijador rápido (índice 28+) + Cera modeladora tanatológica',
      recommendedVolume: '8.5 Litros de solución hiperfijadora',
      dilutionFormula: '200 ml de fluido hiperfijador índice 30 + 3.5 Litros de agua',
      injectionRoute: 'Inyección Carotídea Restringida (RCI) a la cabeza y acceso femoral',
      pressureSetting: 'Presión controlada (10 - 14 PSI) con flujo fino',
      steps: [
        'Limpieza profunda y cauterización de áreas abrasivas.',
        'Inyección arterial carotídea restringida para fijar tejidos faciales.',
        'Secado tisular extremo antes de aplicar cera.',
        'Sutura subdérmica de soporte.',
        'Aplicación de cera tanatológica de restauración.',
        'Modelado de textura de poros cutáneos y maquillaje cremosa opaca.'
      ],
      cosmeticAndRestoration: 'Uso de cera media para reconstrucción del arco cigomático y base correctora opaca.',
      safetyWarnings: [
        'Verificar ausencia de esquirlas óseas cortantes.',
        'Ventilación cruzada activa en sala.'
      ],
      formalReportTemplate: '### INFORME DE RESTAURACIÓN COMPLETA - CASO #088\nReconstrucción facial efectuada con estética apacible y natural.'
    }
  }
];
