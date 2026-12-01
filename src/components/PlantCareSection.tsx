import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Sprout } from 'lucide-react';
import {
  CROP_PRESETS,
  PLANT_CARE_FAQS,
  STORAGE_GUIDELINES,
} from '../data/boneviaData';

interface PlantCareSectionProps {
  onApplyOrderFromCalculator: (suggestedKg: number, contextNote: string) => void;
}

type PlantingMethod = 'pot' | 'lahan';
type GrowthPhase = 'awal' | 'vegetatif' | 'generatif';

const PHASE_MULTIPLIER: Record<GrowthPhase, { factor: number; label: string }> = {
  awal: { factor: 1.15, label: 'Awal Tanam / Olah Tanah' },
  vegetatif: { factor: 1.0, label: 'Vegetatif (Akar & Daun)' },
  generatif: { factor: 1.25, label: 'Generatif (Bunga & Buah)' },
};

export function PlantCareSection({ onApplyOrderFromCalculator }: PlantCareSectionProps) {
  const [selectedCropId, setSelectedCropId] = useState(CROP_PRESETS[1].id);
  const [method, setMethod] = useState<PlantingMethod>('pot');
  const [quantity, setQuantity] = useState<number>(20);
  const [phase, setPhase] = useState<GrowthPhase>('generatif');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const crop = CROP_PRESETS.find((c) => c.id === selectedCropId) || CROP_PRESETS[0];

  const baseGrams = method === 'pot' ? crop.gramsPerPlant : crop.gramsPerSqm;
  const totalGramsPerApplication = Math.round(
    baseGrams * quantity * PHASE_MULTIPLIER[phase].factor
  );
  const totalKgPerApplication = totalGramsPerApplication / 1000;
  const applicationsPerMonth = Math.max(1, Math.round(30 / crop.intervalDays));
  const monthlyKg = totalKgPerApplication * applicationsPerMonth;
  const recommendedPacks = Math.max(1, Math.ceil(monthlyKg));

  const formatGramsOrKg = (grams: number) => {
    if (grams >= 1000) {
      return `${(grams / 1000).toFixed(2).replace('.', ',')} kg (${grams.toLocaleString('id-ID')} gr)`;
    }
    return `${grams.toLocaleString('id-ID')} gram`;
  };

  const handleMethodChange = (nextMethod: PlantingMethod) => {
    setMethod(nextMethod);
    if (nextMethod === 'pot' && quantity > 200) {
      setQuantity(25);
    } else if (nextMethod === 'lahan' && quantity < 5) {
      setQuantity(50);
    }
  };

  return (
    <section id="panduan" className="bg-[#F5F0DF] py-20 lg:py-24 border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#6E9861] mb-2">
            Plant Care Guide · Kalkulator Dosis Interaktif
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#244B32] text-balance">
            Hitung Dosis Pupuk BONEVIA Sesuai Tanaman Anda
          </h2>
          <p className="mt-4 text-base text-[#343A30]/85 leading-relaxed">
            Gunakan kalkulator agronomi di bawah ini untuk menentukan takaran serbuk Kalsium-Fosfor yang tepat berdasarkan jenis komoditas, skala tanam, dan fase pertumbuhan.
          </p>
        </div>

        {/* Interactive Dosage Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 bg-[#FAF7EE] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 space-y-7">
            <div>
              <label
                htmlFor="crop-select"
                className="block text-sm font-semibold text-[#244B32] mb-2"
              >
                01. Pilih Jenis Tanaman
              </label>
              <select
                id="crop-select"
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm sm:text-base text-[#343A30] focus:outline-none focus:border-[#244B32] focus:ring-2 focus:ring-[#244B32]/20"
              >
                {CROP_PRESETS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="block text-sm font-semibold text-[#244B32] mb-2">
                  02. Skala / Media Tanam
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F5F0DF] rounded-xl border border-[#244B32]/12">
                  <button
                    type="button"
                    onClick={() => handleMethodChange('pot')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      method === 'pot'
                        ? 'bg-[#244B32] text-[#F5F0DF]'
                        : 'text-[#343A30] hover:bg-[#EEF3E5]'
                    }`}
                  >
                    Pot / Polybag
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMethodChange('lahan')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      method === 'lahan'
                        ? 'bg-[#244B32] text-[#F5F0DF]'
                        : 'text-[#343A30] hover:bg-[#EEF3E5]'
                    }`}
                  >
                    Lahan (m²)
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quantity-input"
                  className="block text-sm font-semibold text-[#244B32] mb-2"
                >
                  03. {method === 'pot' ? 'Jumlah Tanaman / Pot' : 'Luas Lahan (m²)'}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="quantity-input"
                    type="number"
                    min={1}
                    max={method === 'pot' ? 1000 : 10000}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) || val < 1 ? 1 : val);
                    }}
                    className="w-28 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 font-mono-num text-base font-semibold text-[#244B32] focus:outline-none focus:border-[#244B32]"
                  />
                  <input
                    type="range"
                    aria-label={method === 'pot' ? 'Slider jumlah tanaman' : 'Slider luas lahan'}
                    min={1}
                    max={method === 'pot' ? 200 : 1000}
                    value={Math.min(quantity, method === 'pot' ? 200 : 1000)}
                    onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                    className="flex-1 accent-[#244B32] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#244B32] mb-2">
                04. Fase Pertumbuhan Saat Ini
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(Object.keys(PHASE_MULTIPLIER) as GrowthPhase[]).map((key) => {
                  const active = phase === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPhase(key)}
                      className={`px-3.5 py-3 text-xs font-semibold rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#244B32] text-[#F5F0DF] border-[#244B32]'
                          : 'bg-[#FFFFFF] text-[#343A30] border-[#244B32]/15 hover:bg-[#EEF3E5]'
                      }`}
                    >
                      {PHASE_MULTIPLIER[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#244B32]/12 text-sm text-[#343A30]/85 space-y-1.5">
              <p className="font-semibold text-[#244B32]">Catatan Fase ({PHASE_MULTIPLIER[phase].label}):</p>
              <p>{crop.phaseNote[phase]}</p>
            </div>
          </div>

          {/* Calculated Output */}
          <div className="lg:col-span-5 bg-[#244B32] text-[#F5F0DF] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#B9CD9C] pb-4 border-b border-[#F5F0DF]/15">
                <span>Rekomendasi Takaran</span>
                <span>{crop.category}</span>
              </div>

              <div className="mt-6">
                <p className="text-sm text-[#F5F0DF]/80">Total Dosis per Aplikasi</p>
                <p className="mt-1 font-mono-num text-3xl sm:text-4xl font-bold text-[#D9B978]">
                  {formatGramsOrKg(totalGramsPerApplication)}
                </p>
                <p className="mt-1.5 text-xs text-[#F5F0DF]/75 font-mono-num">
                  Setara ± {Math.max(1, Math.round(totalGramsPerApplication / 12))} sendok makan per aplikasi
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-[#F5F0DF]/15 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#F5F0DF]/75">Interval Pemberian</p>
                  <p className="mt-1 font-mono-num text-lg font-bold text-[#F5F0DF]">
                    Setiap {crop.intervalDays} hari
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#F5F0DF]/75">Kebutuhan per Bulan</p>
                  <p className="mt-1 font-mono-num text-lg font-bold text-[#F5F0DF]">
                    {monthlyKg.toFixed(2).replace('.', ',')} kg
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-[#1b3a26] rounded-xl p-4 border border-[#F5F0DF]/10">
                <p className="text-xs font-semibold text-[#D9B978]">Cara Aplikasi yang Dianjurkan</p>
                <p className="mt-1.5 text-sm text-[#F5F0DF]/90 leading-relaxed">
                  {crop.applicationTip}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F5F0DF]/15 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#F5F0DF]/85">Saran Pembelian (1 bulan):</span>
                <span className="font-mono-num font-bold text-[#D9B978]">
                  {recommendedPacks} Pouch ({recommendedPacks} kg)
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onApplyOrderFromCalculator(
                    recommendedPacks,
                    `Kalkulator Dosis: ${crop.name}, ${quantity} ${method === 'pot' ? 'pot/tanaman' : 'm²'} (${PHASE_MULTIPLIER[phase].label})`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#D9B978] hover:bg-[#e3c68a] text-[#244B32] font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Pesan {recommendedPacks} kg Sesuai Hitungan Ini</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Storage Guidelines & FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-[#244B32]/12">
          {/* Storage */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#6E9861] mb-2">Panduan Penyimpanan</p>
              <h3 className="font-display text-2xl font-extrabold text-[#244B32]">
                Menjaga Mutu Serbuk BONEVIA Tetap Optimal
              </h3>
            </div>
            <div className="space-y-4">
              {STORAGE_GUIDELINES.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 p-5"
                >
                  <p className="font-display font-bold text-sm text-[#244B32]">
                    0{idx + 1}. {item.title}
                  </p>
                  <p className="mt-1.5 text-sm text-[#343A30]/85 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#6E9861] mb-2">Pertanyaan Umum (FAQ)</p>
              <h3 className="font-display text-2xl font-extrabold text-[#244B32]">
                Informasi Teknis Penggunaan Pupuk
              </h3>
            </div>
            <div className="divide-y divide-[#244B32]/12 bg-[#FAF7EE] rounded-2xl border border-[#244B32]/12 overflow-hidden">
              {PLANT_CARE_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#EEF3E5]/50 transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display font-bold text-base text-[#244B32]">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#6E9861] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#343A30]/60 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-[#343A30]/85 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-2 text-xs text-[#343A30]/75">
              <Sprout className="w-4 h-4 text-[#6E9861]" />
              <span>Masih ragu soal kondisi tanah spesifik? Konsultasikan langsung lewat menu Belanja &amp; Kontak di bawah.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
