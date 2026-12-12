import { EXPERIENCES, TESTIMONIALS } from '../data/portfolio';

const TECHNICAL_CAPABILITIES = [
  { group: 'Pengembangan Web', items: 'Next.js (App Router), React 19, TypeScript, Tailwind CSS' },
  { group: 'Backend & Integrasi', items: 'Node.js, PostgreSQL, REST API, Webhook Pelacakan Kargo' },
  { group: 'Ekspor & Impor', items: 'Incoterms 2020 (FOB/CIF/DDP), HS Code, PEB/PIB, COO & L/C' },
  { group: 'Komersial Global', items: 'Portal B2B RFQ, Katalog Multibahasa, Kalkulator CBM & Landed Cost' },
];

export default function AboutAndExperience() {
  return (
    <section id="tentang" className="border-b border-[#E4E4E7] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Philosophy & Dual-Discipline Matrix */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#52525B]">Tentang &amp; Keahlian</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Sinergi Kode yang Andal dan Pengalaman Ekspor-Impor Nyata
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52525B]">
              <p>
                Perdagangan lintas negara menuntut ketelitian tinggi—baik dalam akurasi dokumen pengapalan maupun kejelasan sistem informasi yang menopangnya.
              </p>
              <p>
                Berbekal pengalaman langsung sebagai Web Developer dan praktisi Ekspor-Impor, saya merancang aplikasi web modern yang benar-benar memahami alur kerja bisnis ekspor, kebutuhan buyer internasional, dan kepatuhan kepabeanan.
              </p>
            </div>

            {/* Clean hairline-separated technical matrix */}
            <div className="mt-10 border-t border-[#E4E4E7]">
              {TECHNICAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.group}
                  className="flex flex-col gap-1 border-b border-[#E4E4E7] py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-xs font-semibold text-[#09090B] shrink-0">{cap.group}</span>
                  <span className="text-sm text-[#52525B] sm:text-right">{cap.items}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Career Timeline & Adjacent Testimonials */}
          <div className="lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B]">Rekam Jejak Karier</p>
              <div className="mt-4 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-mono text-xs text-[#52525B] tabular-nums sm:col-span-3">
                      {exp.period}
                    </div>
                    <div className="sm:col-span-9">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#09090B]">
                          {exp.role}
                        </h3>
                        <span className="text-xs text-[#52525B]">
                          {exp.company} · {exp.location}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                        {exp.highlight}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Testimonials */}
            <div className="mt-10">
              <p className="text-xs font-medium tracking-wide text-[#52525B]">Testimoni Mitra &amp; Klien</p>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {TESTIMONIALS.map((item) => (
                  <figure
                    key={item.author}
                    className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F8F9FB] p-6"
                  >
                    <blockquote className="text-sm leading-relaxed text-[#09090B]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-5 border-t border-[#E4E4E7] pt-4">
                      <div className="text-sm font-semibold text-[#09090B]">{item.author}</div>
                      <div className="mt-0.5 text-xs text-[#52525B]">
                        {item.role} · {item.organization}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
