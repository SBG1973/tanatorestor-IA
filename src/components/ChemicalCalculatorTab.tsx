import React, { useState } from 'react';
import { Calculator, FlaskConical, Syringe, BookOpen } from 'lucide-react';

export const ChemicalCalculatorTab: React.FC = () => {
  // C1 * V1 = C2 * V2
  // C1 = Bottle Index (%)
  // C2 = Target Tank Concentration (%)
  // V2 = Target Total Volume in Tank (Gallons or Liters)
  // V1 = Needed Ounces/Ml of Arterial Fluid
  const [bottleIndex, setBottleIndex] = useState<number>(24);
  const [targetStrength, setTargetStrength] = useState<number>(2.0);
  const [volumeUnit, setVolumeUnit] = useState<'gallons' | 'liters'>('gallons');
  const [tankVolume, setTankVolume] = useState<number>(1.0); // 1 gallon = 128 oz

  // Calculations
  const totalOzDesired = volumeUnit === 'gallons' ? tankVolume * 128 : tankVolume * 33.814;
  const ouncesNeeded = bottleIndex > 0 ? (targetStrength * totalOzDesired) / bottleIndex : 0;
  const mlNeeded = ouncesNeeded * 29.5735;
  const waterOzNeeded = Math.max(0, totalOzDesired - ouncesNeeded);
  const waterLitersNeeded = (waterOzNeeded * 29.5735) / 1000;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="pb-4 border-b border-[#1A1A1A]/20">
        <span className="text-[10px] font-sans font-bold tracking-[0.25em] uppercase text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 block mb-1">
          Leyes de Preservación Química
        </span>
        <h2 className="font-playfair text-2xl font-black uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-2">
          <Calculator className="w-6 h-6 text-[#1A1A1A] dark:text-[#F4F1EA]" />
          <span>Calculadora de Dilución y Referencia Vascular</span>
        </h2>
        <p className="text-xs font-newsreader italic text-[#1A1A1A]/80 dark:text-[#F4F1EA]/80 mt-1">
          Cálculo exacto de proporciones según la ley de preservación física (C₁ × V₁ = C₂ × V₂).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator Form */}
        <div className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] p-6 shadow-[4px_4px_0px_#1A1A1A] space-y-6">
          <div className="flex items-center gap-2 border-b border-[#1A1A1A]/20 pb-3">
            <FlaskConical className="w-5 h-5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            <h3 className="font-playfair font-bold text-base uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
              Cálculo de Fluido Arterial
            </h3>
          </div>

          <div className="space-y-5">
            {/* Bottle Index */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA]">
                  Índice de Formol de la Botella (C₁):
                </label>
                <span className="text-xs font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] bg-[#EAE7DF] px-2 py-0.5 border border-[#1A1A1A]">
                  {bottleIndex}% índice
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="36"
                step="1"
                value={bottleIndex}
                onChange={(e) => setBottleIndex(Number(e.target.value))}
                className="w-full accent-[#1A1A1A] cursor-pointer h-2 bg-[#EAE7DF] border border-[#1A1A1A]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 mt-1">
                <span>10% (Ictericia)</span>
                <span>24% (Estándar)</span>
                <span>36% (Híper-fijador)</span>
              </div>
            </div>

            {/* Target Solution Strength */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA]">
                  Concentración Deseada en Tanque (C₂):
                </label>
                <span className="text-xs font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] bg-[#EAE7DF] px-2 py-0.5 border border-[#1A1A1A]">
                  {targetStrength.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={targetStrength}
                onChange={(e) => setTargetStrength(Number(e.target.value))}
                className="w-full accent-[#1A1A1A] cursor-pointer h-2 bg-[#EAE7DF] border border-[#1A1A1A]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60 mt-1">
                <span>0.5% (Suave)</span>
                <span>2.0% (Normal)</span>
                <span>5.0% (Descomposición)</span>
              </div>
            </div>

            {/* Total Tank Volume */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F1EA]">
                  Volumen Total en Tanque (V₂):
                </label>
                <div className="flex items-center gap-1 bg-[#EAE7DF] p-0.5 border border-[#1A1A1A]">
                  <button
                    onClick={() => setVolumeUnit('gallons')}
                    className={`px-2 py-0.5 font-sans font-bold text-[9px] uppercase transition-colors ${
                      volumeUnit === 'gallons' ? 'bg-[#1A1A1A] text-[#F4F1EA]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    Galones
                  </button>
                  <button
                    onClick={() => setVolumeUnit('liters')}
                    className={`px-2 py-0.5 font-sans font-bold text-[9px] uppercase transition-colors ${
                      volumeUnit === 'liters' ? 'bg-[#1A1A1A] text-[#F4F1EA]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    Litros
                  </button>
                </div>
              </div>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="5"
                value={tankVolume}
                onChange={(e) => setTankVolume(Math.max(0.1, Number(e.target.value)))}
                className="w-full p-2.5 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A] text-sm font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] outline-none"
              />
            </div>
          </div>

          {/* Results Box */}
          <div className="bg-[#EAE7DF] dark:bg-[#2A2A2A] p-4 border border-[#1A1A1A] space-y-3">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#1A1A1A] dark:text-[#F4F1EA] block">
              Resultado de Mezcla Requerida:
            </span>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#FFFFFF] dark:bg-[#222222] p-3 border border-[#1A1A1A]">
                <span className="text-[9px] font-sans font-bold text-[#1A1A1A]/70 uppercase block">Fluido Arterial Concentrado</span>
                <span className="text-lg font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] block mt-0.5">
                  {ouncesNeeded.toFixed(1)} oz
                </span>
                <span className="text-xs font-mono text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60">({mlNeeded.toFixed(0)} ml)</span>
              </div>

              <div className="bg-[#FFFFFF] dark:bg-[#222222] p-3 border border-[#1A1A1A]">
                <span className="text-[9px] font-sans font-bold text-[#1A1A1A]/70 uppercase block">Agua / Diluyente</span>
                <span className="text-lg font-mono font-bold text-[#1A1A1A] dark:text-[#F4F1EA] block mt-0.5">
                  {waterLitersNeeded.toFixed(2)} L
                </span>
                <span className="text-xs font-mono text-[#1A1A1A]/60 dark:text-[#F4F1EA]/60">({waterOzNeeded.toFixed(0)} oz)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Anatomical & Injection Points Reference Guide */}
        <div className="bg-[#FFFFFF] dark:bg-[#222222] border border-[#1A1A1A] dark:border-[#EAE7DF] p-6 shadow-[4px_4px_0px_#1A1A1A] space-y-4">
          <div className="flex items-center gap-2 border-b border-[#1A1A1A]/20 pb-3">
            <BookOpen className="w-5 h-5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
            <h3 className="font-playfair font-bold text-base uppercase text-[#1A1A1A] dark:text-[#F4F1EA]">
              Guía de Puntos de Inyección Arterial
            </h3>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A]">
              <h4 className="font-playfair font-bold text-sm uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-1.5 mb-1">
                <Syringe className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                Arteria Carótida Común Derecha (Standard)
              </h4>
              <p className="font-newsreader text-xs text-[#1A1A1A]/90 dark:text-[#F4F1EA]/90 leading-relaxed">
                Lugar de elección universal. Otorga control directo sobre la distribución cefálica y corporal. Se acompaña con drenaje por la Vena Yugular Interna.
              </p>
            </div>

            <div className="p-3.5 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A]">
              <h4 className="font-playfair font-bold text-sm uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-1.5 mb-1">
                <Syringe className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                Inyección Carotídea Restringida (RCI)
              </h4>
              <p className="font-newsreader text-xs text-[#1A1A1A]/90 dark:text-[#F4F1EA]/90 leading-relaxed">
                Se ligan ambas carótidas. Permite inyectar el tronco corporal con solución fuerte sin sobre-saturar la cara, previniendo hinchazón facial.
              </p>
            </div>

            <div className="p-3.5 bg-[#F4F1EA] dark:bg-[#2A2A2A] border border-[#1A1A1A]">
              <h4 className="font-playfair font-bold text-sm uppercase text-[#1A1A1A] dark:text-[#F4F1EA] flex items-center gap-1.5 mb-1">
                <Syringe className="w-3.5 h-3.5 text-[#1A1A1A] dark:text-[#F4F1EA]" />
                Arteria Femoral / Ilíaca Externa
              </h4>
              <p className="font-newsreader text-xs text-[#1A1A1A]/90 dark:text-[#F4F1EA]/90 leading-relaxed">
                Ideal para acceso disimulado en vestimenta. Excelente para extremidades inferiores y en casos de autopsia donde el tronco se trata por separado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

