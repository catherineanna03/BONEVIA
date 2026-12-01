import { ArrowRight, Calculator, QrCode } from 'lucide-react';
import { BONEVIA_ASSETS } from '../data/boneviaData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="home" className="relative bg-[#F5F0DF] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#6E9861] tracking-wide mb-4">
                Natural Nutrition · Sustainable Future · Pupuk Organik Tulang Ayam
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.12] tracking-tight text-[#244B32] text-balance">
                Nutrisi Kalsium &amp; Fosfor Alami dari Limbah Tulang Ayam
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#343A30]/90 max-w-2xl">
                BONEVIA mengolah limbah tulang ayam dari Rumah Potong Ayam mitra menjadi pupuk organik berbutir halus yang menyuburkan tanah, memperkuat perakaran dan batang, serta membantu meningkatkan hasil panen tanpa residu kimia keras.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('belanja')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F5F0DF] bg-[#244B32] hover:bg-[#1b3a26] rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B32]"
                >
                  <span>Pesan Produk BONEVIA</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('panduan')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#244B32] bg-[#FAF7EE] hover:bg-[#EEF3E5] border border-[#244B32]/25 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B32]"
                >
                  <Calculator className="w-4 h-4 text-[#6E9861]" />
                  <span>Hitung Dosis Pupuk</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('scan-learn')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#244B32] hover:text-[#6E9861] underline underline-offset-4 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Buka Scan &amp; Learn QR</span>
                </button>
              </div>
            </div>

            {/* Brand Lockup & Philosophy Note */}
            <div className="mt-10 pt-6 border-t border-[#244B32]/12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <SafeImage
                  src={BONEVIA_ASSETS.logo}
                  alt="Identitas Resmi BONEVIA Natural Nutrition Sustainable Future"
                  className="h-14 w-auto rounded-lg border border-[#244B32]/15 bg-[#FAF7EE] p-1 object-contain"
                  fallbackLabel="BONEVIA"
                />
              </div>
              <p className="text-sm text-[#343A30]/80 leading-relaxed">
                <span className="font-semibold text-[#244B32]">Dari Limbah, untuk Kehidupan Hijau.</span> Dirancang untuk kelompok tani (Poktan/Gapoktan), pembibitan, dan pelaku urban farming di seluruh Indonesia.
              </p>
            </div>
          </div>

          {/* Right Column: Official Product Shot */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 bg-[#FAF7EE] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-xs text-[#343A30]/75 pb-4 border-b border-[#244B32]/10">
                <span className="font-semibold text-[#244B32]">Kemasan Pouch 1 kg</span>
                <span>Serbuk Organik Ca &amp; P</span>
              </div>

              <div className="my-4 flex-1 flex items-center justify-center">
                <SafeImage
                  src={BONEVIA_ASSETS.product}
                  alt="Kemasan Produk Pupuk Organik BONEVIA 1 kg Kaya Kalsium-Fosfor beserta sampel serbuk tepung tulang"
                  className="w-full max-h-[380px] lg:h-full object-contain rounded-xl"
                  fallbackLabel="Pupuk Organik BONEVIA 1 kg"
                />
              </div>

              <div className="pt-4 border-t border-[#244B32]/10 flex items-center justify-between gap-4 text-sm">
                <div>
                  <span className="text-xs text-[#343A30]/70 block">Mulai dari</span>
                  <span className="font-mono-num font-bold text-lg text-[#244B32]">Rp32.000/kg</span>
                  <span className="text-xs text-[#343A30]/70 ml-1.5">(Grosir B2B)</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('belanja')}
                  className="text-xs font-semibold text-[#244B32] hover:text-[#6E9861] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Lihat Pilihan Paket →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Summary Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 p-5">
            <p className="text-xs font-medium text-[#343A30]/70">Mineral Utama</p>
            <p className="mt-1.5 font-display text-lg font-bold text-[#244B32]">Kalsium (Ca) &amp; Fosfor (P)</p>
            <p className="mt-1 text-xs text-[#343A30]/75">Mendukung akar kuat, batang kokoh &amp; pembuahan.</p>
          </div>

          <div className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 p-5">
            <p className="text-xs font-medium text-[#343A30]/70">Harga Eceran (B2C)</p>
            <p className="mt-1.5 font-mono-num text-lg font-bold text-[#244B32]">Rp36.000 / kg</p>
            <p className="mt-1 text-xs text-[#343A30]/75">Kemasan pouch 1 kg untuk kebun rumah &amp; hobi.</p>
          </div>

          <div className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 p-5">
            <p className="text-xs font-medium text-[#343A30]/70">Harga Grosir (B2B)</p>
            <p className="mt-1.5 font-mono-num text-lg font-bold text-[#244B32]">Rp32.000 / kg</p>
            <p className="mt-1 text-xs text-[#343A30]/75">Minimal 10 kg untuk toko tani, reseller &amp; Poktan.</p>
          </div>

          <div className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 p-5">
            <p className="text-xs font-medium text-[#343A30]/70">Pendekatan Produk</p>
            <p className="mt-1.5 font-display text-lg font-bold text-[#244B32]">5 Pilar KARYA</p>
            <p className="mt-1 text-xs text-[#343A30]/75">Kelola limbah, teruji lab, dan akses QR digital.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
