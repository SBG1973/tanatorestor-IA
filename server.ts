import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI Client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Fallback Protocol Generator for offline/unconfigured key mode
function getFallbackProtocol(condition: string, notes: string = "", weight: number = 70, postMortemHours: number = 12) {
  const notesText = notes.trim() ? `Observaciones reportadas: "${notes}".` : "Sin observaciones adicionales.";

  switch (condition) {
    case "ictericia":
      return {
        title: "Protocolo Especial para Ictericia (Hiperbilirrubinemia)",
        diagnosticSummary: `Atención clínica prioritaria para prevenir la reacción química de biliverdina (viraje a tono verdoso). ${notesText}`,
        chemicalRecommendation: "Fluido arterial de bajo índice (0.5% - 1.0%) con Glutaraldehído + Tinte activo neutralizador (Eritrosina)",
        recommendedVolume: `${(weight * 0.12).toFixed(1)} Litros de solución total`,
        dilutionFormula: "120 ml de fluido de bajo índice + 3.8 L de agua tibia desmineralizada + 60 ml de anticoagulante y acondicionador de agua",
        injectionRoute: "Inyección femoral o carotídea con drenaje continuo y controlado",
        pressureSetting: "Presión baja (8 - 12 PSI), flujo suave con pulsación intercalada",
        steps: [
          "Realizar lavado de pre-inyección arterial con acondicionador vascular sin formaldehído para limpiar la masa sanguínea.",
          "Preparar la mezcla arterial primaria con fluido de bajo grado y tinte activo específico para ictericia.",
          "Inyectar solución tibia comenzando con drenaje venoso intermitente por la yugular interna.",
          "Supervisar continuamente el tono cutáneo facial y lechos ungueales; detener la inyección si aparece reacción amarillento-verdosa.",
          "Aspiración de cavidades torácica y abdominal 2 horas después de la perfusión arterial.",
          "Inyección cavitaria con 2 botes de fluido concentrado de cavidad de 30 índices."
        ],
        cosmeticAndRestoration: "Aplicar crema masajeadora con pigmento rosa/melocotón en rostro y manos. Utilizar maquillaje translúcido neutralizador con base cálida.",
        safetyWarnings: [
          "Evitar formaldehídos concentrados de alto índice en la mezcla arterial primaria.",
          "Usar guantes de nitrilo reforzados y protección ocular frente a salpicaduras de líquidos corporales biliares."
        ],
        formalReportTemplate: `### INFORME TANATOLÓGICO Y DE PRESERVACIÓN CLINICA

**Diagnóstico Principal:** Ictericia / Hiperbilirrubinemia severa
**Peso Estimado:** ${weight} kg | **Tiempo Post-Mortem:** ~${postMortemHours} horas
**Técnico Tanatopractor:** Asistente Tanatológico TanaAssist AI

**TÉCNICA APLICADA:**
Se ha ejecutado protocolo de preservación arterial restringida con solución hipocóncentrada de glutaraldehído y tinte cosmético activo. Se logró la estabilización tisular y aclaramiento progresivo de la pigmentación bilirrubínica sin evidencias de oxidación a biliverdina.

**NOTAS ADICIONALES:**
${notesText}

**ESTADO FINAL DE CONSERVACIÓN:**
Tejidos firmes, coloración restaurada con apariencia natural. Preservación garantizada para velación prolongada.`
      };

    case "autopsia":
      return {
        title: "Protocolo de Preservación para Cuerpo con Autopsia",
        diagnosticSummary: `Tratamiento segmentario de 6 puntos por corte toracoabdominal y craneal. ${notesText}`,
        chemicalRecommendation: "Fluido arterial de alto índice (25 - 30+) + Polvos endurecedores absorbentes + Gel fijador de cavidades",
        recommendedVolume: `${(weight * 0.14).toFixed(1)} Litros repartidos por segmentos (Piernas, Brazos, Cabeza)`,
        dilutionFormula: "250 ml de fluido arterial concentrado índice 28 por cada 3 Litros de agua",
        injectionRoute: "Inyección separada de 6 puntos: Arterias ilíacas externas, subclavia/braquiales y carótidas comunes",
        pressureSetting: "Presión media (12 - 18 PSI) por segmentos individuales",
        steps: [
          "Limpiar e inspeccionar todas las ligaduras de los vasos de la cavidad eviscerada.",
          "Inyectar extremidades inferiores de forma independiente a través de las arterias ilíacas externas.",
          "Inyectar extremidades superiores por las arterias subclavia o axilares.",
          "Inyectar la región cefálica mediante las carótidas comunes con inyección restringida (RCI) hacia el cerebro.",
          "Tratar los bloques viscerales sumergiéndolos en fluido concentrado de cavidades en bolsa hermética por 45 minutos.",
          "Abonar la cavidad torácica y abdominal con polvos endurecedores cauterizantes y absorbentes de humedad.",
          "Reorganizar vísceras tratadas, rellenar cavidades con material absorbente y suturar en 'S' o béisbol hermético."
        ],
        cosmeticAndRestoration: "Sellado hermético de incisiones con adhesivo tisular y cinta profiláctica. Tratamiento deshidratante en colgajo craneal antes de suturar scalp.",
        safetyWarnings: [
          "Manejo cuidadoso de bordes de costillas cortadas para evitar punciones accidentales de guantes.",
          "Uso obligatorio de pechera impermeable, mascarilla FFP3 y pantalla facial."
        ],
        formalReportTemplate: `### INFORME TANATOLÓGICO Y RECONSTRUCCIÓN AUTOPSIA

**Diagnóstico Principal:** Post-autopsia médico-legal / anatomopatológica
**Peso Estimado:** ${weight} kg | **Tiempo Post-Mortem:** ~${postMortemHours} horas

**TÉCNICA APLICADA:**
Perfusión arterial de 6 vías independientes. Fijación tisular somática completa. Cauterización de paredes cavitarias con polvos secantes y gel de cavidades. Reconstrucción torácica y craneal con técnica de sutura hermética continua.

**NOTAS ADICIONALES:**
${notesText}

**ESTADO FINAL DE CONSERVACIÓN:**
Estabilidad tisular verificada. Sin filtraciones en incisiones de sutura.`
      };

    case "trauma":
      return {
        title: "Protocolo de Restauración y Reconstrucción por Traumatismo",
        diagnosticSummary: `Fijación tisular intensa con reconstrucción estructural y modelado cosmético. ${notesText}`,
        chemicalRecommendation: "Fluido arterial fijador rápido (índice 28+) + Cera modeladora tanatológica + Cauterizante tópico de fenol",
        recommendedVolume: `${(weight * 0.11).toFixed(1)} Litros de solución hiperfijadora`,
        dilutionFormula: "200 ml de fluido hiperfijador índice 30 + 3 Litros de agua desmineralizada + 30 ml de sellador cauterizante",
        injectionRoute: "Inyección Carotídea Restringida (RCI) a la cabeza y accesos arteriales colaterales",
        pressureSetting: "Presión controlada baja-media (10 - 14 PSI) con flujo fino",
        steps: [
          "Limpieza profunda y cauterización de áreas abrasivas o laceraciones faciales/craneales con solución deshidratante.",
          "Inyección arterial carotídea restringida para fijar con firmeza los tejidos faciales sin producir edema secundario.",
          "Secado tisular extremo con lámpara infrarroja suave o secadores de aire para asegurar adhesión de ceras.",
          "Sutura subdérmica de soporte para aproximar bordes heridos.",
          "Aplicación de cera tanatológica de restauración (firmeza media/alta) para moldear contornos ausentes o fracturados.",
          "Modelado de textura de poros cutáneos y aplicación de cosmética opaca en capas delgadas."
        ],
        cosmeticAndRestoration: "Sellar heridas con cera derretida/moldeable, aplicar fijador en aerosol, cosmetología aerográfica o cremosa opaca con tonos cálidos.",
        safetyWarnings: [
          "Verificar la ausencia de esquirlas óseas sueltas antes de manipular tejidos con las manos.",
          "Ventilación cruzada obligatoria durante la manipulación de cauterizantes fenólicos y solventes."
        ],
        formalReportTemplate: `### INFORME DE RESTAURACIÓN TANATOESTÉTICA

**Diagnóstico Principal:** Reconstrucción tisular y ósea por traumatismo
**Peso Estimado:** ${weight} kg | **Tiempo Post-Mortem:** ~${postMortemHours} horas

**TÉCNICA APLICADA:**
Inyección arterial fijadora localizada. Reconstrucción anatómica facial con ceras de restauración de alta densidad y suturas subdérmicas. Restauración cosmetológica opaca para velación a ataúd abierto.

**NOTAS ADICIONALES:**
${notesText}

**ESTADO FINAL DE CONSERVACIÓN:**
Reconstrucción estética de apariencia apacible y natural. Tejidos secos, firmes y estabilizados.`
      };

    default: // estandar
      return {
        title: "Protocolo de Preservación Tanatológica Estándar",
        diagnosticSummary: `Preservación arterial básica para caso normal sin patologías obstructivas o destructivas complejas. ${notesText}`,
        chemicalRecommendation: "Fluido arterial estándar (índice 20 - 24) + Acondicionador vascular + Fluido de cavidad concentrado",
        recommendedVolume: `${(weight * 0.12).toFixed(1)} Litros de solución conservadora`,
        dilutionFormula: "180 ml de fluido arterial índice 22 + 3.8 L de agua tibia + 40 ml de desinfectante buco-nasal",
        injectionRoute: "Arteria carótida común derecha y vena yugular interna derecha (o acceso femoral)",
        pressureSetting: "Presión estándar (12 - 15 PSI) con flujo moderado (12 - 15 oz/min)",
        steps: [
          "Desinfección buconasal y ocular primaria con solución antiséptica de amplio espectro.",
          "Aseo corporal general, lavado de cabello y flexibilización de rigor mortis mediante masajes pasivos.",
          "Fijación de facciones (cierre de ojos con tapas anatómicas, fijación mandibular mediante sutura o ligadura).",
          "Incisión sobre la carótida común derecha e inserción de cánula arterial y tubo de drenaje yugular.",
          "Perfusión arterial continua controlando coloración, drenaje venoso y expansión en lechos capilares.",
          "Aspiración de cavidades torácica, abdominal y pélvica mediante trócar tanatológico.",
          "Instilación de 2 botes (aprox. 800 ml) de fluido concentrado de cavidad."
        ],
        cosmeticAndRestoration: "Aplicación de crema humectante facial, cierre cosmético de incisiones y cosmetología ligera de acabado natural.",
        safetyWarnings: [
          "Mantener equipo de protección individual estándar (EPI): bata impermeable, mascarilla, guantes y patucos.",
          "Verificar estanqueidad de las conexiones de la bomba de perfusión."
        ],
        formalReportTemplate: `### INFORME TANATOLÓGICO DE PRESERVACIÓN ESTÁNDAR

**Diagnóstico Principal:** Caso Estándar / Preservación Normal
**Peso Estimado:** ${weight} kg | **Tiempo Post-Mortem:** ~${postMortemHours} horas

**TÉCNICA APLICADA:**
Inyección arterial carotídeo-yugular y aspiración-instilación cavitaria. Fijación anatómica homogénea lograda en la totalidad de lechos microvasculares.

**NOTAS ADICIONALES:**
${notesText}

**ESTADO FINAL DE CONSERVACIÓN:**
Cuerpo higienizado, preservado y acondicionando adecuadamente para servicios funerarios.`
      };
  }
}

// API Endpoint to Generate Protocol via Gemini AI or Fallback
app.post("/api/generate-protocol", async (req, res) => {
  try {
    const { condition, notes, weight = 70, postMortemHours = 12, technicianName = "Técnico Tanatopractor", mortuaryName = "Centro Tanatológico" } = req.body;

    const ai = getGeminiClient();

    if (!ai) {
      console.log("No GEMINI_API_KEY available, returning clinical fallback protocol.");
      const fallback = getFallbackProtocol(condition, notes, weight, postMortemHours);
      return res.json({ success: true, isAiGenerated: false, data: fallback });
    }

    const prompt = `Actúa como un Tanatopractor Máster y Patólogo clínico experto. Genera un protocolo de preservación tanatológica e informe profesional en formato JSON estricto para el siguiente caso:
- Estado/Diagnóstico: "${condition}"
- Notas del técnico: "${notes || "Ninguna"}"
- Peso corporal estimado: ${weight} kg
- Tiempo post-mortem estimado: ${postMortemHours} horas
- Nombre del técnico: "${technicianName}"
- Instalación/Tanatorio: "${mortuaryName}"

Devuelve un JSON con exactamente los siguientes campos:
{
  "title": "Título claro del protocolo en español",
  "diagnosticSummary": "Resumen clínico del estado y riesgos fisiológicos",
  "chemicalRecommendation": "Químicos y preservantes específicos recomendados con sus índices",
  "recommendedVolume": "Volumen total de solución calculado (en Litros)",
  "dilutionFormula": "Fórmula exacta de dilución (ml de fluido + Litros de agua + aditivos)",
  "injectionRoute": "Vías de acceso arterial y venoso recomendadas",
  "pressureSetting": "Configuración recomendada de presión (PSI) y flujo de bomba",
  "steps": ["Paso 1...", "Paso 2...", "Paso 3...", "Paso 4...", "Paso 5..."],
  "cosmeticAndRestoration": "Recomendaciones de tanatoestética, neutralización de tono y ceras/maquillaje",
  "safetyWarnings": ["Advertencia de bioseguridad 1...", "Advertencia 2..."],
  "formalReportTemplate": "Un informe tanatológico formal completo en formato Markdown redactado profesionalmente para adjuntar al expediente."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            diagnosticSummary: { type: Type.STRING },
            chemicalRecommendation: { type: Type.STRING },
            recommendedVolume: { type: Type.STRING },
            dilutionFormula: { type: Type.STRING },
            injectionRoute: { type: Type.STRING },
            pressureSetting: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            cosmeticAndRestoration: { type: Type.STRING },
            safetyWarnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            formalReportTemplate: { type: Type.STRING }
          },
          required: [
            "title", "diagnosticSummary", "chemicalRecommendation", "recommendedVolume",
            "dilutionFormula", "injectionRoute", "pressureSetting", "steps",
            "cosmeticAndRestoration", "safetyWarnings", "formalReportTemplate"
          ]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Empty response from Gemini AI");
    }

    const parsedData = JSON.parse(jsonText);
    return res.json({ success: true, isAiGenerated: true, data: parsedData });

  } catch (err: any) {
    console.error("Error generating protocol with Gemini AI:", err);
    // Return high quality fallback rather than erroring out
    const { condition, notes, weight, postMortemHours } = req.body;
    const fallback = getFallbackProtocol(condition, notes, weight, postMortemHours);
    return res.json({ success: true, isAiGenerated: false, data: fallback, errorNotice: err.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TanaAssist AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
