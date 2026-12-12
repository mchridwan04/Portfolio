import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Layers, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Web & Next.js',
  'Export-Import Systems',
  'B2B Trade Portal',
];

function DiagramEdgeVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F4F5F7] p-6">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#52525B]">
        <span>HS Code &amp; Lartas Engine</span>
        <span className="tabular-nums">42 ms Lookup</span>
      </div>
      <svg viewBox="0 0 360 150" className="my-2 w-full" aria-hidden="true">
        <rect x="8" y="55" width="88" height="40" rx="8" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="52" y="79" textAnchor="middle" fontSize="10" fill="#09090B" fontFamily="monospace">
          HS 0901.21
        </text>
        <path d="M96 75 H134" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="134" y="45" width="92" height="60" rx="8" fill="#09090B" />
        <text x="180" y="72" textAnchor="middle" fontSize="10" fill="#FFFFFF" fontFamily="monospace">
          BTKI Parser
        </text>
        <text x="180" y="88" textAnchor="middle" fontSize="9" fill="#93C5FD" fontFamily="monospace">
          Tariff &amp; Permit
        </text>
        <path d="M226 60 L268 35 M226 75 H268 M226 90 L268 115" stroke="#A1A1AA" strokeWidth="1.25" />
        <rect x="268" y="18" width="84" height="30" rx="6" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="310" y="37" textAnchor="middle" fontSize="9" fill="#52525B" fontFamily="monospace">
          BM · PPN · PPh
        </text>
        <rect x="268" y="60" width="84" height="30" rx="6" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="310" y="79" textAnchor="middle" fontSize="9" fill="#52525B" fontFamily="monospace">
          Cek Lartas
        </text>
        <rect x="268" y="102" width="84" height="30" rx="6" fill="#FFFFFF" stroke="#D4D4D8" />
        <text x="310" y="121" textAnchor="middle" fontSize="9" fill="#52525B" fontFamily="monospace">
          COO / SKA
        </text>
      </svg>
      <div className="flex items-center justify-between border-t border-[#E4E4E7] pt-3 text-[11px] font-mono text-[#52525B]">
        <span>11.400+ Pos Tarif BTKI</span>
        <span>100% Clearance</span>
      </div>
    </div>
  );
}

function DiagramTokensVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F4F5F7] p-6">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#52525B]">
        <span>Incoterms 2020 Cost Matrix</span>
        <span className="tabular-nums">USD / TEU</span>
      </div>
      <div className="my-2 space-y-2.5">
        <div className="flex items-baseline justify-between border-b border-[#E4E4E7] pb-2">
          <span className="font-display text-lg font-bold tracking-tight text-[#09090B]">FOB Port of Origin</span>
          <span className="font-mono text-xs text-[#52525B] tabular-nums">$18,450</span>
        </div>
        <div className="flex items-baseline justify-between border-b border-[#E4E4E7] pb-2">
          <span className="font-display text-lg font-semibold text-[#09090B]">CIF Destination</span>
          <span className="font-mono text-xs text-[#52525B] tabular-nums">$21,120</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-[#2563EB]">DDP Landed Cost</span>
          <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">$24,890</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#E4E4E7] pt-3 text-[11px] font-mono text-[#52525B]">
        <span>11 Skema Incoterms</span>
        <span>850+ Tim Eksportir</span>
      </div>
    </div>
  );
}

function ProjectCardVisual({
  project,
  isFeatured,
}: {
  project: ProjectItem;
  isFeatured: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'diagram-edge') {
    return <DiagramEdgeVisual />;
  }

  if (project.visualType === 'diagram-tokens') {
    return <DiagramTokensVisual />;
  }

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
          isFeatured ? 'min-h-[240px]' : ''
        }`}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F4F5] p-6 text-center">
      <Layers className="h-8 w-8 text-[#52525B]" />
      <p className="mt-2 font-display text-sm font-semibold text-[#09090B]">{project.title}</p>
    </div>
  );
}

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(
    () => (selectedProjectId ? PROJECTS.findIndex((p) => p.id === selectedProjectId) : -1),
    [selectedProjectId]
  );
  const selectedProject = selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedProjectId(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id);
      } else if (e.key === 'ArrowLeft') {
        setSelectedProjectId(PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, selectedIndex]);

  return (
    <section id="karya" className="border-b border-[#E4E4E7] bg-[#F8F9FB] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Header + Segmented Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-[#E4E4E7] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#52525B]">
              <span>Studi Kasus Pilihan</span>
              <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
              <span className="font-mono tabular-nums">2024—2026</span>
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Proyek Web &amp; Sistem Perdagangan Ekspor-Impor
            </h2>
          </div>

          {/* Interactive segmented filter tabs (functional buttons, single-line) */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-[#09090B] text-white'
                      : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#09090B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isBentoLead = activeCategory === 'Semua' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-colors duration-150 hover:border-[#09090B]/40 ${
                  isBentoLead ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <div
                    className={`w-full overflow-hidden border-b border-[#E4E4E7] bg-[#F4F5F7] ${
                      isBentoLead ? 'aspect-[16/10] lg:flex-1' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectCardVisual project={project} isFeatured={isBentoLead} />
                  </div>

                  <div className="flex flex-col justify-between p-6">
                    <div>
                      {/* Zero-pill metadata line */}
                      <div className="flex items-center justify-between gap-4 text-xs text-[#52525B]">
                        <span>
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-1.5 text-[#A1A1AA]">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#2563EB] opacity-90 transition-transform duration-150 group-hover:translate-x-0.5">
                          <span>Studi Kasus</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h3
                        className={`mt-2.5 font-display font-bold tracking-tight text-[#09090B] ${
                          isBentoLead ? 'text-2xl lg:text-[1.75rem]' : 'text-xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52525B]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E4E4E7] pt-4 text-xs font-mono text-[#52525B]">
                      {project.stack.slice(0, isBentoLead ? 5 : 3).map((tech, idx, arr) => (
                        <span key={tech} className="inline-flex items-center gap-3">
                          <span>{tech}</span>
                          {idx < arr.length - 1 && (
                            <span aria-hidden="true" className="text-[#D4D4D8]">/</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Case-Study Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedProjectId(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E4E4E7] px-6 py-4">
              <div className="min-w-0">
                <p className="truncate text-xs text-[#52525B]">
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                  <span aria-hidden="true" className="mx-2 text-[#A1A1AA]">·</span>
                  <span>{selectedProject.category}</span>
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-0.5 truncate font-display text-xl font-bold tracking-tight text-[#09090B]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Tutup pratinjau proyek"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-6 lg:p-8">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F5F7]">
                <ProjectCardVisual project={selectedProject} isFeatured />
              </div>

              {/* Quantitative Metrics Strip */}
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-[#F8F9FB] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {selectedProject.metrics.map((metric) => (
                  <div key={metric.label} className="px-5 py-4">
                    <div className="font-mono text-2xl font-medium text-[#09090B] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-[#52525B]">{metric.label}</div>
                  </div>
                ))}
              </div>

              {/* Challenge / Solution / Outcome Prose */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#09090B]">
                    Tantangan Utama
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#09090B]">
                    Pendekatan Arsitektur
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {selectedProject.solution}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#09090B]">
                    Dampak Terukur
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              {/* Stack & External Links */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#E4E4E7] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#52525B]">
                  <span className="font-semibold text-[#09090B]">Teknologi:</span>
                  {selectedProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span>{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:border-[#09090B] whitespace-nowrap"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Kode Sumber</span>
                  </a>
                  <a
                    href="#kontak"
                    onClick={() => setSelectedProjectId(null)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                  >
                    <span>Diskusikan Proyek Serupa</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Footer Pagination */}
            <div className="flex items-center justify-between border-t border-[#E4E4E7] bg-[#F8F9FB] px-6 py-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedProjectId(PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id)
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#09090B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Sebelumnya</span>
              </button>
              <span className="font-mono text-xs text-[#52525B] tabular-nums">
                {selectedIndex + 1} / {PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProjectId(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#09090B]"
              >
                <span>Berikutnya</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
