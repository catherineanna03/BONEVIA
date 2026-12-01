import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BONEVIA_ASSETS } from '../data/boneviaData';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'panduan', label: 'Panduan' },
  { id: 'scan-learn', label: 'Scan & Learn' },
  { id: 'growers', label: 'Growers' },
  { id: 'belanja', label: 'Belanja' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7EE]/95 backdrop-blur-sm border-b border-[#244B32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B32] rounded-md"
        >
          <SafeImage
            src={BONEVIA_ASSETS.logo}
            alt="Logo BONEVIA"
            className="w-8 h-8 object-cover rounded-md border border-[#244B32]/15"
            fallbackLabel="B"
          />
          <span className="font-display text-xl font-extrabold tracking-tight text-[#244B32] whitespace-nowrap shrink-0">
            BONEVIA
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="text-sm font-medium text-[#343A30]/85 hover:text-[#244B32] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#6E9861] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B32]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('belanja')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#F5F0DF] bg-[#244B32] hover:bg-[#1b3a26] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B32]"
          >
            Pesan Sekarang
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#244B32] hover:bg-[#B9CD9C]/25 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#244B32]/12 bg-[#FAF7EE] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="block px-3 py-3 text-base font-medium text-[#343A30] hover:bg-[#EEF3E5] hover:text-[#244B32] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('belanja')}
              className="w-full py-3 px-4 text-sm font-semibold text-[#F5F0DF] bg-[#244B32] rounded-lg hover:bg-[#1b3a26] transition-colors cursor-pointer"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
