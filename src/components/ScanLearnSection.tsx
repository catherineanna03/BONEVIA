import { useState } from 'react';
import { Check, Copy, ExternalLink, QrCode } from 'lucide-react';
import { BONEVIA_CONTACT } from '../data/boneviaData';

type ScanTab = 'ringkasan' | 'aplikasi' | 'mutu';

interface ScanLearnSectionProps {
  onNavigate: (sectionId: string) => void;
  highlightedFromQr?: boolean;
}

export function ScanLearnSection({ onNavigate, highlightedFromQr }: ScanLearnSectionProps) {
  const [activeTab, setActiveTab] = useState<ScanTab>('ringkasan');
  const [copiedLink, setCopiedLink] = useState(false);

  const qrDestinationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?qr=bonevia-1kg#scan-learn`
      : 'https://bonevia.id/?qr=bonevia-1kg#scan-learn';

  const handleCopyQrLink = async () => {
    try {
      await navigator.clipboard.writeText(qrDestinationUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const whatsappConsultUrl = `https://wa.me/${BONEVIA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Halo Tim Agronomi BONEVIA, saya baru memindai QR Code pada kemasan 1 kg dan ingin berkonsultasi mengenai pemakaian pupuk.'
  )}`;

  return (
    <section id="scan-learn" className="bg-[#FAF7EE] py-20 lg:py-24 border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6E9861] mb-2">
              Scan &amp; Learn · Akses Digital Kemasan BONEVIA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#244B32] text-balance">
              Panduan Instan dari QR Code Kemasan Tanpa Aplikasi Tambahan
            </h2>
            <p className="mt-3 text-base text-[#343A30]/85 leading-relaxed">
              {highlightedFromQr
                ? 'Anda membuka panduan digital resmi dari QR Code kemasan BONEVIA 1 kg. Semua informasi dosis, cara pakai, dan konsultasi tersedia di bawah ini.'
                : 'Setiap kemasan pouch BONEVIA dilengkapi QR Code yang langsung terhubung ke halaman panduan cepat ini agar petani dan pekebun tidak salah takaran.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyQrLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-[#244B32]/20 bg-[#F5F0DF] hover:bg-[#EEF3E5] text-[#244B32] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#6E9861]" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? 'Tautan QR Disalin' : 'Salin Tautan QR'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive QR Card */}
          <div className="lg:col-span-4 bg-[#244B32] text-[#F5F0DF] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#B9CD9C] pb-4 border-b border-[#F5F0DF]/15">
                <span>Kartu QR Kemasan</span>
                <span className="font-mono-num">1 kg Pouch</span>
              </div>

              {/* Clean Scannable-Style Vector QR Graphic */}
              <div className="my-6 bg-[#FAF7EE] rounded-2xl p-6 flex flex-col items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="w-40 h-40 text-[#244B32]"
                  role="img"
                  aria-label="QR Code Kemasan BONEVIA Scan & Learn"
                >
                  {/* Top-left finder */}
                  <rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="18" y="18" width="12" height="12" rx="2" fill="currentColor" />
                  {/* Top-right finder */}
                  <rect x="80" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="90" y="18" width="12" height="12" rx="2" fill="currentColor" />
                  {/* Bottom-left finder */}
                  <rect x="8" y="80" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                  <rect x="18" y="90" width="12" height="12" rx="2" fill="currentColor" />
                  {/* Matrix dots */}
                  <rect x="48" y="10" width="8" height="8" fill="currentColor" />
                  <rect x="64" y="10" width="8" height="8" fill="currentColor" />
                  <rect x="56" y="22" width="8" height="8" fill="currentColor" />
                  <rect x="48" y="34" width="12" height="8" fill="currentColor" />
                  <rect x="10" y="48" width="8" height="8" fill="currentColor" />
                  <rect x="24" y="54" width="10" height="8" fill="currentColor" />
                  <rect x="48" y="48" width="24" height="24" rx="4" fill="#6E9861" />
                  <path d="M55 60 C55 54, 65 54, 65 60 C65 65, 58 67, 55 60 Z" fill="#FAF7EE" />
                  <rect x="82" y="48" width="8" height="12" fill="currentColor" />
                  <rect x="98" y="52" width="12" height="8" fill="currentColor" />
                  <rect x="80" y="68" width="12" height="8" fill="currentColor" />
                  <rect x="102" y="68" width="8" height="12" fill="currentColor" />
                  <rect x="50" y="82" width="10" height="8" fill="currentColor" />
                  <rect x="68" y="84" width="8" height="10" fill="currentColor" />
                  <rect x="86" y="86" width="10" height="10" fill="currentColor" />
                  <rect x="104" y="86" width="8" height="8" fill="currentColor" />
                  <rect x="48" y="102" width="12" height="8" fill="currentColor" />
                  <rect x="72" y="102" width="16" height="8" fill="currentColor" />
                  <rect x="98" y="102" width="12" height="8" fill="currentColor" />
                </svg>
                <p className="mt-3 text-xs font-semibold text-[#244B32]">
                  Scan untuk Panduan &amp; Dosis Produk
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onNavigate('panduan')}
                className="w-full py-3 px-4 rounded-xl bg-[#D9B978] hover:bg-[#e3c68a] text-[#244B32] text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Buka Kalkulator Dosis Cepat</span>
              </button>

              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl border border-[#F5F0DF]/25 hover:bg-[#1b3a26] text-[#F5F0DF] text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <span>Konsultasi Agronomi WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Digital Pocket Guide Content */}
          <div className="lg:col-span-8 bg-[#F5F0DF] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Segmented Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#FAF7EE] rounded-xl border border-[#244B32]/12 w-fit">
                <button
                  type="button"
                  onClick={() => setActiveTab('ringkasan')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'ringkasan'
                      ? 'bg-[#244B32] text-[#F5F0DF]'
                      : 'text-[#343A30] hover:bg-[#EEF3E5]'
                  }`}
                >
                  Ringkasan Kemasan
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('aplikasi')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'aplikasi'
                      ? 'bg-[#244B32] text-[#F5F0DF]'
                      : 'text-[#343A30] hover:bg-[#EEF3E5]'
                  }`}
                >
                  3 Langkah Pemakaian
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('mutu')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'mutu'
                      ? 'bg-[#244B32] text-[#F5F0DF]'
                      : 'text-[#343A30] hover:bg-[#EEF3E5]'
                  }`}
                >
                  Mutu &amp; Keamanan
                </button>
              </div>

              {activeTab === 'ringkasan' && (
                <div className="mt-8 space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#244B32]">
                      BONEVIA Pupuk Organik Kaya Kalsium-Fosfor (1 kg)
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#343A30]/85 leading-relaxed">
                      Pupuk organik berbentuk serbuk halus hasil pengolahan limbah tulang ayam terstandar. Cocok untuk olah tanah awal, pemeliharaan vegetatif, dan penguatan fase pembungaan hingga panen.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#244B32]/12">
                    <div className="bg-[#FAF7EE] rounded-xl p-4 border border-[#244B32]/10">
                      <p className="text-xs text-[#343A30]/70">Dosis Pot / Polybag</p>
                      <p className="mt-1 font-mono-num text-lg font-bold text-[#244B32]">10–25 gr / pot</p>
                      <p className="mt-1 text-xs text-[#343A30]/75">Sekitar 1–2 sendok makan per 2–3 minggu.</p>
                    </div>
                    <div className="bg-[#FAF7EE] rounded-xl p-4 border border-[#244B32]/10">
                      <p className="text-xs text-[#343A30]/70">Dosis Bedengan / Lahan</p>
                      <p className="mt-1 font-mono-num text-lg font-bold text-[#244B32]">70–120 gr / m²</p>
                      <p className="mt-1 text-xs text-[#343A30]/75">Ditabur merata saat olah tanah &amp; susulan.</p>
                    </div>
                    <div className="bg-[#FAF7EE] rounded-xl p-4 border border-[#244B32]/10">
                      <p className="text-xs text-[#343A30]/70">Masa Simpan</p>
                      <p className="mt-1 font-mono-num text-lg font-bold text-[#244B32]">24 Bulan</p>
                      <p className="mt-1 text-xs text-[#343A30]/75">Dalam kondisi segel tertutup kering.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'aplikasi' && (
                <div className="mt-8 space-y-5">
                  <h3 className="font-display text-2xl font-bold text-[#244B32]">
                    Cara Aplikasi Praktis dalam 3 Langkah
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#FAF7EE] rounded-xl p-5 border border-[#244B32]/10">
                      <p className="font-mono-num text-sm font-bold text-[#6E9861]">01.</p>
                      <p className="mt-2 font-display font-bold text-base text-[#244B32]">Gemburkan Tanah</p>
                      <p className="mt-1.5 text-sm text-[#343A30]/85">
                        Buat alur melingkar tipis berjarak 4–5 cm dari pangkal batang tanaman atau aduk langsung ke media pot baru.
                      </p>
                    </div>
                    <div className="bg-[#FAF7EE] rounded-xl p-5 border border-[#244B32]/10">
                      <p className="font-mono-num text-sm font-bold text-[#6E9861]">02.</p>
                      <p className="mt-2 font-display font-bold text-base text-[#244B32]">Tabur &amp; Tutup Tipis</p>
                      <p className="mt-1.5 text-sm text-[#343A30]/85">
                        Taburkan serbuk BONEVIA sesuai takaran kalkulator, lalu tutup tipis dengan tanah atau kompos agar tidak hanyut.
                      </p>
                    </div>
                    <div className="bg-[#FAF7EE] rounded-xl p-5 border border-[#244B32]/10">
                      <p className="font-mono-num text-sm font-bold text-[#6E9861]">03.</p>
                      <p className="mt-2 font-display font-bold text-base text-[#244B32]">Siram Merata</p>
                      <p className="mt-1.5 text-sm text-[#343A30]/85">
                        Siram media tanam hingga lembab untuk membantu mikroba tanah mulai melepaskan kalsium dan fosfor alami ke akar.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'mutu' && (
                <div className="mt-8 space-y-5">
                  <h3 className="font-display text-2xl font-bold text-[#244B32]">
                    Jaminan Mutu, Uji Lab &amp; Keamanan Penggunaan
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#FAF7EE] rounded-xl p-5 border border-[#244B32]/10">
                      <p className="font-display font-bold text-base text-[#244B32]">
                        Sterilisasi Termal &amp; QC Laboratorium
                      </p>
                      <p className="mt-1.5 text-sm text-[#343A30]/85 leading-relaxed">
                        Limbah tulang ayam diproses melalui pemanasan terkontrol dan diuji bersama laboratorium pertanian mitra untuk memastikan keamanan mikrobiologi serta konsistensi mineral Ca-P.
                      </p>
                    </div>
                    <div className="bg-[#FAF7EE] rounded-xl p-5 border border-[#244B32]/10">
                      <p className="font-display font-bold text-base text-[#244B32]">
                        Aman untuk Kebun Pangan Rumah
                      </p>
                      <p className="mt-1.5 text-sm text-[#343A30]/85 leading-relaxed">
                        Bebas bahan kimia sintetis keras, tidak membakar akar saat dosis sesuai anjuran, dan mendukung kesehatan jangka panjang cacing serta mikroorganisme penyubur tanah.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#244B32]/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#343A30]/75">
              <span>Produk: BONEVIA Pupuk Organik 1 kg · Kaya Kalsium-Fosfor</span>
              <button
                type="button"
                onClick={() => onNavigate('belanja')}
                className="font-semibold text-[#244B32] hover:text-[#6E9861] underline underline-offset-4 cursor-pointer"
              >
                Pesan Ulang Kemasan BONEVIA →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
