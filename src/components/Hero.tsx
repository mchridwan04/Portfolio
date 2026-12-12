import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-[#E4E4E7] bg-[#F8F9FB]">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-12 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B]">
                <span>{PROFILE.title}</span>
                <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
                <span>{PROFILE.location}</span>
              </p>

              <h1
                className="mt-5 font-display font-bold tracking-tight text-[#09090B] leading-[1.06]"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                Menghubungkan Rekayasa Web Modern dengan Perdagangan Global.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#52525B]">
                Saya <span className="font-semibold text-[#09090B]">{PROFILE.name}</span>—seorang Web Developer dan praktisi Ekspor-Impor. Saya merancang aplikasi web berkinerja tinggi berbasis Next.js &amp; TypeScript sekaligus menangani sistem digital dan operasional perdagangan internasional.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Lihat Karya Terpilih</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#tentang"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:border-[#09090B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Profil &amp; Pengalaman</span>
                <ArrowUpRight className="h-4 w-4 text-[#52525B]" />
              </a>
            </div>
          </div>

          {/* Right Column: Matching height visual container */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white lg:min-h-[440px]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#F4F4F5] via-white to-[#E4E4E7] p-8 text-center">
                  <Layers className="h-10 w-10 text-[#52525B]" />
                  <p className="mt-3 font-display text-lg font-semibold text-[#09090B]">{PROFILE.name}</p>
                  <p className="mt-1 text-sm text-[#52525B]">{PROFILE.title}</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-6 py-5">
                <p className="text-xs font-medium text-white/90">
                  <span>{PROFILE.availability}</span>
                  <span aria-hidden="true" className="mx-2 text-white/60">·</span>
                  <span className="font-mono">Next.js · TypeScript · Export-Import</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column KPI strip below hero split */}
      <div className="border-t border-[#E4E4E7] bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-[#E4E4E7] sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {PROFILE.metrics.map((item) => (
            <div key={item.label} className="px-6 py-6 lg:px-8">
              <div className="font-mono text-2xl font-medium tracking-tight text-[#09090B] tabular-nums lg:text-3xl">
                {item.value}
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#52525B]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle animated editorial marquee ribbon */}
      <div className="overflow-hidden border-t border-[#E4E4E7] bg-[#F8F9FB] py-3" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-[#52525B]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 whitespace-nowrap">
              <span>Web Development</span>
              <span className="text-[#A1A1AA]">·</span>
              <span>Next.js &amp; TypeScript</span>
              <span className="text-[#A1A1AA]">·</span>
              <span>Export-Import Operations</span>
              <span className="text-[#A1A1AA]">·</span>
              <span>B2B Trade Portals</span>
              <span className="text-[#A1A1AA]">·</span>
              <span>Customs &amp; HS Code Systems</span>
              <span className="text-[#A1A1AA]">·</span>
              <span>Incoterms 2020 &amp; Logistics</span>
              <span className="text-[#A1A1AA]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
