import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-[#E4E4E7] bg-[#F8F9FB]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="text-xs text-[#52525B]">
          <span className="font-semibold text-[#09090B]">{PROFILE.name}</span>
          <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
          <span>© 2026 Hak Cipta Dilindungi</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B]">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#09090B]"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#09090B]"
          >
            LinkedIn
          </a>
          <a
            href="#karya"
            className="transition-colors hover:text-[#09090B]"
          >
            Karya
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-[#09090B] transition-colors hover:text-[#2563EB]"
          >
            <span>Ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
