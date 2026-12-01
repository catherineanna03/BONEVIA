import { BONEVIA_ASSETS } from '../data/boneviaData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#244B32] text-[#F5F0DF] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F5F0DF]/15">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SafeImage
                src={BONEVIA_ASSETS.logo}
                alt="Logo BONEVIA"
                className="w-10 h-10 rounded-lg object-cover bg-[#FAF7EE] p-0.5"
                fallbackLabel="BONEVIA"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-[#F5F0DF]">
                  BONEVIA
                </p>
                <p className="text-xs text-[#B9CD9C]">
                  Natural Nutrition. Sustainable Future.
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F5F0DF]/80 leading-relaxed max-w-md">
              Pupuk organik kaya Kalsium dan Fosfor dari limbah tulang ayam untuk mendukung pertanian berkelanjutan, urban farming, dan kesuburan tanah jangka panjang.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-display font-bold text-sm text-[#D9B978] mb-3">
              Navigasi Halaman
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#F5F0DF]/85">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#tentang"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tentang');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  Tentang BONEVIA
                </a>
              </li>
              <li>
                <a
                  href="#panduan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('panduan');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  Plant Care &amp; Dosis
                </a>
              </li>
              <li>
                <a
                  href="#scan-learn"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('scan-learn');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  Scan &amp; Learn QR
                </a>
              </li>
              <li>
                <a
                  href="#growers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('growers');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  BONEVIA Growers
                </a>
              </li>
              <li>
                <a
                  href="#belanja"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('belanja');
                  }}
                  className="hover:text-[#D9B978] transition-colors"
                >
                  Shop &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="font-display font-bold text-sm text-[#D9B978]">
              Daftar Harga Resmi
            </p>
            <p className="text-sm text-[#F5F0DF]/85">
              Eceran (B2C): <span className="font-mono-num font-bold text-[#F5F0DF]">Rp36.000/kg</span>
            </p>
            <p className="text-sm text-[#F5F0DF]/85">
              Grosir (B2B): <span className="font-mono-num font-bold text-[#F5F0DF]">Rp32.000/kg</span>
            </p>
            <p className="text-xs text-[#B9CD9C] pt-1">
              Dari Limbah, untuk Kehidupan Hijau.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F0DF]/70">
          <p>© {new Date().getFullYear()} BONEVIA. Pupuk Organik Kaya Kalsium-Fosfor.</p>
          <p>Platform Informasi, Edukasi Pertanian &amp; Pemesanan Produk</p>
        </div>
      </div>
    </footer>
  );
}
