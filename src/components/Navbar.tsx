import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Karya', href: '#karya' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#F8F9FB]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-[#09090B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-sm"
        >
          Mochamad Ridwan
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-[#09090B] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#09090B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#09090B] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Mulai Proyek
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:bg-[#F4F4F5] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E4E7] bg-white px-6 py-4 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#09090B] hover:text-[#2563EB]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#09090B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB]"
            >
              Mulai Proyek
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
