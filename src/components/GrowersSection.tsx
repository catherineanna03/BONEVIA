import { useState, type FormEvent } from 'react';
import { INITIAL_GROWER_STORIES, type GrowerStory } from '../data/boneviaData';

type SegmentFilter = 'Semua' | 'Urban Farming' | 'Petani & Poktan' | 'Pembibitan';

const SEGMENTS: SegmentFilter[] = ['Semua', 'Urban Farming', 'Petani & Poktan', 'Pembibitan'];

export function GrowersSection() {
  const [stories, setStories] = useState<GrowerStory[]>(INITIAL_GROWER_STORIES);
  const [filter, setFilter] = useState<SegmentFilter>('Semua');
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');
  const [segment, setSegment] = useState<'Urban Farming' | 'Petani & Poktan' | 'Pembibitan'>('Urban Farming');
  const [crop, setCrop] = useState('');
  const [quote, setQuote] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const filteredStories =
    filter === 'Semua' ? stories : stories.filter((item) => item.segment === filter);

  const handleSubmitStory = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !crop.trim() || !quote.trim()) {
      setFormNotice('Mohon lengkapi nama, jenis tanaman, dan ulasan budidaya Anda.');
      return;
    }

    const newStory: GrowerStory = {
      id: `grower-${Date.now()}`,
      name: name.trim(),
      role: segment === 'Urban Farming' ? 'Pelaku Urban Farming' : segment === 'Pembibitan' ? 'Pengelola Pembibitan' : 'Anggota Kelompok Tani',
      organization: organization.trim() || 'Kebun Mandiri',
      city: city.trim() || 'Indonesia',
      segment,
      crop: crop.trim(),
      duration: 'Baru Dibagikan',
      before: 'Mencari nutrisi kalsium-fosfor organik yang mudah diaplikasikan.',
      outcome: 'Menggunakan pupuk BONEVIA secara berkala pada media tanam.',
      quote: quote.trim(),
    };

    setStories((prev) => [newStory, ...prev]);
    setFilter('Semua');
    setName('');
    setOrganization('');
    setCity('');
    setCrop('');
    setQuote('');
    setShowForm(false);
    setFormNotice('Terima kasih! Pengalaman budidaya Anda telah ditambahkan ke komunitas BONEVIA Growers.');
  };

  return (
    <section id="growers" className="bg-[#F5F0DF] py-20 lg:py-24 border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6E9861] mb-2">
              Komunitas BONEVIA Growers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#244B32] text-balance">
              Cerita Hasil Budidaya dari Petani &amp; Pekebun Nusantara
            </h2>
            <p className="mt-3 text-base text-[#343A30]/85">
              Pengalaman nyata kelompok tani, usaha pembibitan, dan pelaku urban farming setelah menggunakan pupuk organik Kalsium-Fosfor BONEVIA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setFormNotice(null);
              }}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#244B32] hover:bg-[#1b3a26] text-[#F5F0DF] transition-colors cursor-pointer whitespace-nowrap"
            >
              {showForm ? 'Tutup Form Ulasan' : 'Bagikan Hasil Budidaya'}
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 p-1 bg-[#FAF7EE] rounded-xl border border-[#244B32]/12">
            {SEGMENTS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#244B32] text-[#F5F0DF]'
                      : 'text-[#343A30] hover:bg-[#EEF3E5]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#343A30]/75 font-mono-num">
            Menampilkan {filteredStories.length} cerita budidaya
          </p>
        </div>

        {formNotice && (
          <div className="mt-6 bg-[#EEF3E5] border border-[#6E9861]/40 text-[#244B32] rounded-xl px-5 py-3.5 text-sm font-medium">
            {formNotice}
          </div>
        )}

        {/* Interactive Share Story Form */}
        {showForm && (
          <form
            onSubmit={handleSubmitStory}
            className="mt-8 bg-[#FAF7EE] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#244B32]/12 pb-4">
              <h3 className="font-display text-lg font-bold text-[#244B32]">
                Tulis Pengalaman &amp; Hasil Budidaya Anda
              </h3>
              <span className="text-xs text-[#343A30]/70">Komunitas BONEVIA Growers</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="grower-name" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  id="grower-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
              <div>
                <label htmlFor="grower-org" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Komunitas / Poktan / Kebun
                </label>
                <input
                  id="grower-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Contoh: Kebun Hijau Sidoarjo"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
              <div>
                <label htmlFor="grower-city" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Kota / Kabupaten
                </label>
                <input
                  id="grower-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Contoh: Sidoarjo, Jawa Timur"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
              <div>
                <label htmlFor="grower-segment" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Kategori
                </label>
                <select
                  id="grower-segment"
                  value={segment}
                  onChange={(e) =>
                    setSegment(
                      e.target.value as 'Urban Farming' | 'Petani & Poktan' | 'Pembibitan'
                    )
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                >
                  <option value="Urban Farming">Urban Farming</option>
                  <option value="Petani & Poktan">Petani &amp; Poktan</option>
                  <option value="Pembibitan">Pembibitan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label htmlFor="grower-crop" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Tanaman yang Dibudidayakan *
                </label>
                <input
                  id="grower-crop"
                  type="text"
                  required
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  placeholder="Contoh: Tomat Cherry & Cabai Rawit (30 pot)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
              <div>
                <label htmlFor="grower-quote" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Hasil &amp; Ulasan Pemakaian *
                </label>
                <input
                  id="grower-quote"
                  type="text"
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Ceritakan perubahan pertumbuhan akar, bunga, atau panen..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 text-sm font-medium text-[#343A30] hover:bg-[#EEF3E5] rounded-xl transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-[#F5F0DF] bg-[#244B32] hover:bg-[#1b3a26] rounded-xl transition-colors cursor-pointer"
              >
                Kirim Cerita Budidaya
              </button>
            </div>
          </form>
        )}

        {/* Stories Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="bg-[#FAF7EE] rounded-2xl border border-[#244B32]/12 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#6E9861]">
                  {story.segment} · {story.city} · {story.duration}
                </p>

                <h3 className="mt-3 font-display text-lg font-bold text-[#244B32]">
                  {story.crop}
                </h3>

                <blockquote className="mt-4 text-sm sm:text-base text-[#343A30]/90 leading-relaxed">
                  “{story.quote}”
                </blockquote>

                <div className="mt-5 pt-4 border-t border-[#244B32]/10 space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-[#343A30]/75">Kondisi Awal: </span>
                    <span className="text-[#343A30]/85">{story.before}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#244B32]">Hasil Terlihat: </span>
                    <span className="text-[#244B32] font-medium">{story.outcome}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#244B32]/12">
                <p className="font-display font-bold text-sm text-[#244B32]">{story.name}</p>
                <p className="text-xs text-[#343A30]/75">
                  {story.role} · {story.organization}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
