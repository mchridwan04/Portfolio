import { AlertCircle, Check, Copy, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE, SERVICES } from '../data/portfolio';

const PROJECT_TYPES = [
  'Aplikasi Web Next.js',
  'Portal B2B Ekspor',
  'Sistem Dokumen Trade',
  'Konsultasi Ekspor-Impor',
];

const BUDGET_TIERS = ['< Rp 25 Juta', 'Rp 25–60 Juta', '> Rp 60 Juta'];

interface SubmittedInquiry {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export default function ServicesAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_TIERS[1]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName) {
      setError('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (trimmedMsg.length < 10) {
      setError('Mohon jelaskan kebutuhan proyek minimal 10 karakter.');
      return;
    }

    setError(null);
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      budget,
      message: trimmedMsg,
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(null);
    setError(null);
  };

  return (
    <>
      {/* Services Section */}
      <section id="layanan" className="border-b border-[#E4E4E7] bg-[#F8F9FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#52525B]">Kapabilitas & Layanan</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Layanan Pengembangan Web &amp; Solusi Ekspor-Impor
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-6 lg:p-8"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#2563EB] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#09090B]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4E4E7] pt-4 text-xs text-[#52525B]">
                  {service.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#52525B]">Diskusi Proyek</p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] lg:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Mari Kolaborasi di Proyek Web atau Ekspor-Impor Anda
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                Bagikan kebutuhan pengembangan aplikasi web, pembuatan portal buyer ekspor, atau konsultasi operasional perdagangan internasional Anda. Saya merespons setiap pesan dalam 1 hari kerja.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E4E4E7] pt-6">
                <div>
                  <div className="text-xs font-medium text-[#52525B]">Email Langsung</div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-sm font-medium text-[#09090B] underline decoration-[#D4D4D8] underline-offset-4 hover:decoration-[#09090B]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#F8F9FB] px-3 py-1 text-xs font-medium text-[#09090B] transition-colors hover:border-[#09090B] whitespace-nowrap"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#52525B]" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#52525B]">Lokasi & Jadwal</div>
                  <p className="mt-1 text-sm text-[#09090B]">
                    {PROFILE.location} · {PROFILE.availability}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FB] p-6 lg:p-8">
                {submitted ? (
                  <div className="py-4">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB]">
                      <Check className="h-4 w-4" />
                      <span>Pesan Terkirim</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#09090B]">
                      Terima kasih, {submitted.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                      Ringkasan kebutuhan Anda telah dicatat. Balasan akan dikirimkan ke{' '}
                      <span className="font-mono text-[#09090B]">{submitted.email}</span> dalam 1 hari kerja.
                    </p>

                    <div className="mt-6 divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-white px-5">
                      <div className="flex justify-between gap-4 py-3 text-xs">
                        <span className="text-[#52525B]">Kategori</span>
                        <span className="font-medium text-[#09090B]">{submitted.projectType}</span>
                      </div>
                      <div className="flex justify-between gap-4 py-3 text-xs">
                        <span className="text-[#52525B]">Estimasi Anggaran</span>
                        <span className="font-mono font-medium text-[#09090B]">{submitted.budget}</span>
                      </div>
                      <div className="py-3 text-xs">
                        <span className="block text-[#52525B]">Ringkasan</span>
                        <p className="mt-1 text-sm text-[#09090B]">{submitted.message}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-5 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:border-[#09090B]"
                    >
                      Kirim Pesan Lainnya
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#09090B]">
                          Nama Lengkap
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Contoh: Bagas Mahendra"
                          className="mt-2 w-full rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-[#09090B]">
                          Email Kerja
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="bagas@perusahaan.co.id"
                          className="mt-2 w-full rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#09090B]">Fokus Proyek</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {PROJECT_TYPES.map((type) => {
                          const active = projectType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setProjectType(type)}
                              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                active
                                  ? 'border-[#09090B] bg-[#09090B] text-white'
                                  : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#09090B]/40 hover:text-[#09090B]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#09090B]">Estimasi Anggaran</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {BUDGET_TIERS.map((tier) => {
                          const active = budget === tier;
                          return (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => setBudget(tier)}
                              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                active
                                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                  : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#09090B]/40 hover:text-[#09090B]'
                              }`}
                            >
                              {tier}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[#09090B]">
                        Ringkasan Proyek & Target Waktu
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan singkat tujuan aplikasi, fitur utama, atau perkiraan waktu rilis..."
                        className="mt-2 w-full rounded-lg border border-[#E4E4E7] bg-white px-4 py-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                      >
                        <span>Kirim Ringkasan Proyek</span>
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
