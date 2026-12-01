import { useState } from 'react';
import { BONEVIA_ASSETS, KARYA_PILLARS, MASCOT_CHARACTERS, PRODUCTION_PROCESS } from '../data/boneviaData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const [activeKaryaIndex, setActiveKaryaIndex] = useState(0);
  const [activeMascotId, setActiveMascotId] = useState(MASCOT_CHARACTERS[0].id);

  const selectedKarya = KARYA_PILLARS[activeKaryaIndex];
  const selectedMascot = MASCOT_CHARACTERS.find((m) => m.id === activeMascotId) || MASCOT_CHARACTERS[0];

  return (
    <section id="tentang" className="bg-[#FAF7EE] py-20 lg:py-24 border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro + Mineral & Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6E9861] mb-3">
              Tentang BONEVIA · Ekonomi Sirkular Pertanian
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#244B32] text-balance">
              Dari Limbah Tulang Ayam Menjadi Mineral Penyubur Tanah
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#343A30]/90">
              Setiap hari, Rumah Potong Ayam (RPA) menghasilkan limbah tulang yang sering terbuang sia-sia. BONEVIA bermitra langsung dengan RPA, kelompok tani (Poktan/Gapoktan), serta laboratorium pengujian pupuk untuk mengolah tulang ayam menjadi pupuk organik kaya <strong className="font-semibold text-[#244B32]">Kalsium (Ca)</strong> dan <strong className="font-semibold text-[#244B32]">Fosfor (P)</strong>.
            </p>

            {/* Clean Unboxed Mineral Composition Table */}
            <div className="mt-8 pt-6 border-t border-[#244B32]/15 space-y-4">
              <h3 className="font-display text-base font-bold text-[#244B32]">
                Peran Mineral Alami dalam BONEVIA
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-display font-bold text-sm text-[#244B32]">Kalsium Organik (Ca)</p>
                  <p className="mt-1 text-sm text-[#343A30]/85 leading-relaxed">
                    Memperkuat dinding sel tanaman, mengokohkan batang agar tidak mudah rebah, dan membantu menetralkan pH tanah masam.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[#244B32]">Fosfor Alami (P)</p>
                  <p className="mt-1 text-sm text-[#343A30]/85 leading-relaxed">
                    Memacu pertumbuhan akar muda, mempercepat pembungaan serempak, serta mendukung pembuahan yang lebih bernas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="lg:col-span-7">
            <div className="bg-[#F5F0DF] rounded-2xl border border-[#244B32]/12 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-[#244B32]/12">
                <h3 className="font-display text-xl font-bold text-[#244B32]">
                  Alur Pengolahan Higienis &amp; Terstandar
                </h3>
                <span className="text-xs text-[#343A30]/75">
                  RPA Mitra · Uji Lab · QC Kemasan
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PRODUCTION_PROCESS.map((item) => (
                  <div key={item.step} className="space-y-2">
                    <span className="font-mono-num text-sm font-bold text-[#6E9861]">
                      {item.step}.
                    </span>
                    <h4 className="font-display text-base font-bold text-[#244B32]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#343A30]/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Keunggulan KARYA */}
        <div className="pt-12 border-t border-[#244B32]/12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6E9861] mb-2">Keunggulan Utama Produk</p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#244B32] text-balance">
              Lima Nilai KARYA di Setiap Kemasan BONEVIA
            </h3>
            <p className="mt-3 text-base text-[#343A30]/85">
              Pilih setiap huruf K-A-R-Y-A untuk melihat komitmen kualitas dan keberlanjutan di balik pupuk organik BONEVIA.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2">
              {KARYA_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeKaryaIndex;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActiveKaryaIndex(idx)}
                    className={`w-full text-left px-5 py-4 rounded-xl border transition-colors duration-150 flex items-center gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-[#244B32] text-[#F5F0DF] border-[#244B32]'
                        : 'bg-[#F5F0DF] text-[#343A30] border-[#244B32]/12 hover:bg-[#EEF3E5]'
                    }`}
                  >
                    <span
                      className={`font-display text-xl font-extrabold w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-[#D9B978] text-[#244B32]' : 'bg-[#EEF3E5] text-[#244B32]'
                      }`}
                    >
                      {pillar.letter}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-base truncate">{pillar.title}</p>
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          isActive ? 'text-[#F5F0DF]/80' : 'text-[#343A30]/75'
                        }`}
                      >
                        {pillar.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#EEF3E5]/70 rounded-2xl border border-[#244B32]/12 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#6E9861]">
                  Pilar 0{activeKaryaIndex + 1} dari 05 · Prinsip KARYA
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <span className="font-display text-4xl font-extrabold text-[#244B32] w-14 h-14 rounded-xl bg-[#D9B978]/40 flex items-center justify-center shrink-0">
                    {selectedKarya.letter}
                  </span>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-[#244B32]">
                    {selectedKarya.title}
                  </h4>
                </div>
                <p className="mt-6 text-lg font-medium text-[#244B32] leading-relaxed">
                  {selectedKarya.summary}
                </p>
                <p className="mt-4 text-base text-[#343A30]/90 leading-relaxed">
                  {selectedKarya.detail}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#244B32]/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#343A30]/80">
                <span>Mitra Uji: Laboratorium Pertanian &amp; Pengujian Pupuk</span>
                <span>Standar: SOP Sanitasi &amp; Penggilingan Halus</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Showcase */}
        <div className="pt-12 border-t border-[#244B32]/12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6E9861] mb-2">Maskot Resmi BONEVIA</p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#244B32] text-balance">
                Mengenal Sahabat Pertanian Hijau BONEVIA
              </h3>
              <p className="mt-3 text-base text-[#343A30]/85">
                Lima karakter maskot BONEVIA merepresentasikan semangat riset, pendampingan petani, perlindungan lingkungan, dan kolaborasi komunitas pertanian.
              </p>
            </div>

            {/* Interactive Mascot Selector */}
            <div className="flex flex-wrap gap-1.5 bg-[#F5F0DF] p-1.5 rounded-xl border border-[#244B32]/12">
              {MASCOT_CHARACTERS.map((mascot) => {
                const active = mascot.id === selectedMascot.id;
                return (
                  <button
                    key={mascot.id}
                    type="button"
                    onClick={() => setActiveMascotId(mascot.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#244B32] text-[#F5F0DF]'
                        : 'text-[#343A30] hover:bg-[#EEF3E5]'
                    }`}
                  >
                    {mascot.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl border border-[#244B32]/12 p-4 sm:p-6 flex items-center justify-center">
              <SafeImage
                src={BONEVIA_ASSETS.mascots}
                alt="Lima Karakter Maskot BONEVIA: Si Semangat, Si Peneliti, Si Petani, Si Pelindung, dan Si Sahabat"
                className="w-full h-auto max-h-[420px] object-contain rounded-xl"
                fallbackLabel="Maskot Resmi BONEVIA"
              />
            </div>

            <div className="lg:col-span-4 bg-[#F5F0DF] rounded-2xl border border-[#244B32]/12 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6E9861]">
                  Profil Maskot · {selectedMascot.role}
                </p>
                <h4 className="mt-3 font-display text-2xl font-extrabold text-[#244B32]">
                  {selectedMascot.name}
                </h4>
                <p className="mt-3 text-base font-medium text-[#244B32]/90">
                  “{selectedMascot.tagline}”
                </p>
                <p className="mt-4 text-sm text-[#343A30]/85 leading-relaxed">
                  {selectedMascot.focus}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#244B32]/12 flex items-center justify-between text-xs text-[#343A30]/75">
                <span>Slogan: Dari Limbah, untuk Kehidupan Hijau</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
