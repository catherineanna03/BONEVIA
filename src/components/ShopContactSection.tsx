import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {
  BONEVIA_ASSETS,
  BONEVIA_CONTACT,
  PRICING_TIERS,
} from '../data/boneviaData';
import { SafeImage } from './SafeImage';

interface ShopContactSectionProps {
  externalOrderKg?: number | null;
  externalNote?: string;
}

export function ShopContactSection({
  externalOrderKg,
  externalNote,
}: ShopContactSectionProps) {
  const [tierId, setTierId] = useState<'b2c' | 'b2b'>('b2c');
  const [quantityKg, setQuantityKg] = useState<number>(2);
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedOrder, setCopiedOrder] = useState(false);

  useEffect(() => {
    if (externalOrderKg && externalOrderKg > 0) {
      if (externalOrderKg >= 10) {
        setTierId('b2b');
      } else {
        setTierId('b2c');
      }
      setQuantityKg(externalOrderKg);
    }
    if (externalNote) {
      setNotes(externalNote);
    }
  }, [externalOrderKg, externalNote]);

  const activeTier = PRICING_TIERS.find((t) => t.id === tierId) || PRICING_TIERS[0];

  const handleSelectTier = (nextTierId: 'b2c' | 'b2b') => {
    setTierId(nextTierId);
    if (nextTierId === 'b2b' && quantityKg < 10) {
      setQuantityKg(10);
    } else if (nextTierId === 'b2c' && quantityKg >= 10) {
      setQuantityKg(3);
    }
  };

  const handleQuantityChange = (nextKg: number) => {
    const min = activeTier.minKg;
    const clamped = Math.max(min, Math.min(5000, nextKg));
    setQuantityKg(clamped);
  };

  const totalPrice = quantityKg * activeTier.pricePerKg;
  const b2bSavings =
    tierId === 'b2b' ? quantityKg * (36000 - 32000) : 0;

  const formatRupiah = (amount: number) =>
    `Rp${amount.toLocaleString('id-ID')}`;

  const orderSummaryText = [
    'Halo Admin BONEVIA, saya ingin memesan Pupuk Organik BONEVIA:',
    `- Jenis Pembelian: ${activeTier.label} (${formatRupiah(activeTier.pricePerKg)}/kg)`,
    `- Jumlah: ${quantityKg} kg (${quantityKg} pouch @ 1 kg)`,
    `- Estimasi Total: ${formatRupiah(totalPrice)}`,
    customerName.trim() ? `- Nama: ${customerName.trim()}` : '- Nama: (belum diisi)',
    customerCity.trim() ? `- Kota / Alamat: ${customerCity.trim()}` : '- Kota / Alamat: (belum diisi)',
    notes.trim() ? `- Catatan: ${notes.trim()}` : '',
    'Mohon info ketersediaan stok, ongkos kirim, dan metode pembayaran. Terima kasih.',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappOrderUrl = `https://wa.me/${BONEVIA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    orderSummaryText
  )}`;

  const emailOrderUrl = `mailto:${BONEVIA_CONTACT.email}?subject=${encodeURIComponent(
    `Pemesanan BONEVIA ${activeTier.label} (${quantityKg} kg)`
  )}&body=${encodeURIComponent(orderSummaryText)}`;

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2500);
    } catch {
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2500);
    }
  };

  return (
    <section id="belanja" className="bg-[#FAF7EE] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#6E9861] mb-2">
            Shop &amp; Contact · Pemesanan Eceran &amp; Grosir
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#244B32] text-balance">
            Pesan Pupuk Organik BONEVIA Langsung via WhatsApp
          </h2>
          <p className="mt-3 text-base text-[#343A30]/85 leading-relaxed">
            Pilih paket pembelian Eceran (B2C) atau Grosir (B2B), tentukan jumlah kilogram, lalu kirim pesanan otomatis ke WhatsApp atau kontak resmi BONEVIA.
          </p>
        </div>

        {/* Tier Cards: B2C vs B2B */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRICING_TIERS.map((tier) => {
            const isSelected = tier.id === tierId;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleSelectTier(tier.id)}
                className={`text-left rounded-2xl border p-6 sm:p-8 transition-colors cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#244B32] text-[#F5F0DF] border-[#244B32]'
                    : 'bg-[#F5F0DF] text-[#343A30] border-[#244B32]/15 hover:bg-[#EEF3E5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-[#D9B978]' : 'text-[#6E9861]'
                      }`}
                    >
                      {tier.segment}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-[#B9CD9C]' : 'text-[#343A30]/65'
                      }`}
                    >
                      {isSelected ? 'Paket Dipilih' : 'Pilih Paket'}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                    <h3
                      className={`font-display text-2xl font-extrabold ${
                        isSelected ? 'text-[#F5F0DF]' : 'text-[#244B32]'
                      }`}
                    >
                      {tier.label}
                    </h3>
                    <p
                      className={`font-mono-num text-2xl sm:text-3xl font-bold ${
                        isSelected ? 'text-[#D9B978]' : 'text-[#244B32]'
                      }`}
                    >
                      {formatRupiah(tier.pricePerKg)}
                      <span className="text-sm font-normal opacity-80"> / kg</span>
                    </p>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? 'text-[#F5F0DF]/85' : 'text-[#343A30]/85'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <ul
                  className={`mt-6 pt-5 border-t space-y-2 text-xs sm:text-sm ${
                    isSelected
                      ? 'border-[#F5F0DF]/15 text-[#F5F0DF]/90'
                      : 'border-[#244B32]/12 text-[#343A30]/85'
                  }`}
                >
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isSelected ? 'text-[#D9B978]' : 'text-[#6E9861]'
                        }`}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Interactive Purchase Builder + Contact Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Order Menu Configurator */}
          <div className="lg:col-span-7 bg-[#F5F0DF] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4 pb-5 border-b border-[#244B32]/12">
              <SafeImage
                src={BONEVIA_ASSETS.product}
                alt="Produk Pupuk Organik BONEVIA 1 kg"
                className="w-16 h-16 rounded-xl object-contain bg-[#FFFFFF] border border-[#244B32]/12 p-1 shrink-0"
                fallbackLabel="BONEVIA"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-[#244B32]">
                  Menu Pemesanan BONEVIA ({activeTier.label})
                </h3>
                <p className="text-sm text-[#343A30]/80">
                  Harga satuan <span className="font-mono-num font-semibold text-[#244B32]">{formatRupiah(activeTier.pricePerKg)}/kg</span> · Minimal pemesanan {activeTier.minKg} kg
                </p>
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#244B32]">
                  Jumlah Pembelian (kg)
                </span>
                <span className="text-xs text-[#343A30]/75">
                  Kemasan pouch bersih @ 1 kg
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeTier.recommendedKg.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleQuantityChange(preset)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-mono-num font-semibold rounded-xl border transition-colors cursor-pointer ${
                      quantityKg === preset
                        ? 'bg-[#244B32] text-[#F5F0DF] border-[#244B32]'
                        : 'bg-[#FAF7EE] text-[#244B32] border-[#244B32]/20 hover:bg-[#EEF3E5]'
                    }`}
                  >
                    {preset} kg
                  </button>
                ))}

                <div className="flex items-center bg-[#FFFFFF] rounded-xl border border-[#244B32]/20 ml-auto">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(quantityKg - 1)}
                    aria-label="Kurangi jumlah kilogram"
                    className="w-10 h-10 flex items-center justify-center text-[#244B32] hover:bg-[#EEF3E5] rounded-l-xl transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    aria-label="Jumlah pembelian dalam kilogram"
                    min={activeTier.minKg}
                    value={quantityKg}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      handleQuantityChange(Number.isNaN(val) ? activeTier.minKg : val);
                    }}
                    className="w-16 text-center font-mono-num text-sm font-bold text-[#244B32] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(quantityKg + 1)}
                    aria-label="Tambah jumlah kilogram"
                    className="w-10 h-10 flex items-center justify-center text-[#244B32] hover:bg-[#EEF3E5] rounded-r-xl transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {tierId === 'b2c' && quantityKg >= 10 && (
                <div className="bg-[#EEF3E5] border border-[#6E9861]/35 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#244B32] font-medium">
                    Pembelian {quantityKg} kg berhak mendapat harga Grosir (B2B) Rp32.000/kg!
                  </span>
                  <button
                    type="button"
                    onClick={() => setTierId('b2b')}
                    className="font-bold text-[#244B32] underline underline-offset-4 cursor-pointer"
                  >
                    Gunakan Harga Grosir
                  </button>
                </div>
              )}
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-name" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Nama Lengkap / Toko / Poktan
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Ibu Rina / Toko Tani Subur"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
              <div>
                <label htmlFor="order-city" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                  Kota &amp; Alamat Pengiriman
                </label>
                <input
                  id="order-city"
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="Contoh: Kec. Gubeng, Surabaya"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="order-notes" className="block text-xs font-semibold text-[#244B32] mb-1.5">
                Catatan Pesanan (Opsional)
              </label>
              <input
                id="order-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Untuk tanaman cabai & tomat, atau permintaan faktur B2B"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#244B32]/20 text-sm text-[#343A30] focus:outline-none focus:border-[#244B32]"
              />
            </div>

            {/* Summary Box */}
            <div className="bg-[#FAF7EE] rounded-xl border border-[#244B32]/15 p-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#343A30]/80">
                  {activeTier.label} ({quantityKg} kg × {formatRupiah(activeTier.pricePerKg)})
                </span>
                <span className="font-mono-num font-semibold text-[#244B32]">
                  {formatRupiah(totalPrice)}
                </span>
              </div>

              {b2bSavings > 0 && (
                <div className="flex items-center justify-between text-xs text-[#6E9861] font-semibold">
                  <span>Hemat pembelian grosir B2B</span>
                  <span className="font-mono-num">- {formatRupiah(b2bSavings)}</span>
                </div>
              )}

              <div className="pt-3 border-t border-[#244B32]/12 flex items-center justify-between">
                <span className="font-display font-bold text-base text-[#244B32]">
                  Estimasi Total Produk
                </span>
                <span className="font-mono-num text-2xl font-extrabold text-[#244B32]">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
              <p className="text-xs text-[#343A30]/70">
                *Belum termasuk ongkos kirim. Admin WhatsApp akan mengonfirmasi tarif ekspedisi/kargo terbaik sesuai lokasi Anda.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-[#244B32] hover:bg-[#1b3a26] text-[#F5F0DF] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 text-[#D9B978]" />
                <span>Pesan via WhatsApp</span>
                <ExternalLink className="w-4 h-4 opacity-80" />
              </a>

              <a
                href={emailOrderUrl}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border border-[#244B32]/25 bg-[#FAF7EE] hover:bg-[#EEF3E5] text-[#244B32] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Kirim via Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyOrder}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-[#244B32]/20 bg-[#FFFFFF] hover:bg-[#EEF3E5] text-[#244B32] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedOrder ? (
                  <Check className="w-4 h-4 text-[#6E9861]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedOrder ? 'Tersalin' : 'Salin Detail'}</span>
              </button>
            </div>
          </div>

          {/* Right: Direct Contact, Marketplace & Partnership Info */}
          <div className="lg:col-span-5 bg-[#F5F0DF] rounded-2xl border border-[#244B32]/15 p-6 sm:p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#6E9861]">
                  Saluran Resmi &amp; Kemitraan
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#244B32]">
                  Hubungi Tim BONEVIA
                </h3>
                <p className="mt-2 text-sm text-[#343A30]/85 leading-relaxed">
                  Tersedia layanan konsultasi dosis pupuk, pengadaan kelompok tani (Poktan/Gapoktan), reseller, serta kemitraan toko pertanian.
                </p>
              </div>

              <div className="divide-y divide-[#244B32]/12 border-y border-[#244B32]/12">
                <div className="py-4 flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#244B32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#343A30]/70">WhatsApp Pemesanan &amp; Agronomi</p>
                    <a
                      href={whatsappOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-num text-base font-bold text-[#244B32] hover:underline"
                    >
                      {BONEVIA_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#244B32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#343A30]/70">Email Resmi &amp; Penawaran B2B</p>
                    <a
                      href={`mailto:${BONEVIA_CONTACT.email}`}
                      className="text-base font-semibold text-[#244B32] hover:underline"
                    >
                      {BONEVIA_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <ShoppingBag className="w-5 h-5 text-[#244B32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#343A30]/70">Marketplace &amp; Media Sosial</p>
                    <p className="text-sm font-semibold text-[#244B32] mt-0.5">
                      {BONEVIA_CONTACT.shopee}
                    </p>
                    <p className="text-xs text-[#343A30]/80 mt-1">
                      Instagram {BONEVIA_CONTACT.instagram} · TikTok {BONEVIA_CONTACT.tiktok} · Facebook {BONEVIA_CONTACT.facebook}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#244B32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#343A30]/70">Lokasi &amp; Jam Layanan</p>
                    <p className="text-sm font-medium text-[#244B32] mt-0.5">
                      {BONEVIA_CONTACT.address}
                    </p>
                    <p className="text-xs text-[#343A30]/75 mt-1">{BONEVIA_CONTACT.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#EEF3E5] rounded-xl border border-[#244B32]/12 p-5">
              <p className="font-display font-bold text-sm text-[#244B32]">
                Program Kemitraan B2B &amp; Loyalti
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#343A30]/85 leading-relaxed">
                Dapatkan harga grosir Rp32.000/kg, diskon pembelian ulang, paket bundling, dan program referral untuk toko pertanian maupun Poktan/Gapoktan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
