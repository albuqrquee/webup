import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  MapPin,
  MessageCircle,
  Search,
  Star,
} from 'lucide-react';
import { NICHE_TABS, WHATSAPP_URL } from '../data/siteContent';

export function NichesSection() {
  const [activeNicheId, setActiveNicheId] = useState<string>(NICHE_TABS[0].id);
  const current =
    NICHE_TABS.find((tab) => tab.id === activeNicheId) ?? NICHE_TABS[0];

  return (
    <section id="nichos" className="bg-[#0B2447] text-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-sm font-semibold tracking-wide text-[#14B8A6] tabular-nums">
            02. Para quem criamos
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Modelos pensados para o seu segmento conquistar confiança imediata.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
            Selecione um nicho abaixo e veja como o seu site é apresentado para quem
            busca pelo seu serviço.
          </p>
        </motion.div>

        {/* Interactive Niche Tabs */}
        <div
          role="tablist"
          aria-label="Nichos atendidos pela WebUp Sites"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {NICHE_TABS.map((tab) => {
            const isActive = tab.id === activeNicheId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveNicheId(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#14B8A6] text-white shadow-lg'
                    : 'bg-white/10 text-white/80 hover:bg-white/15 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Niche Showcase Content */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
            >
              {/* Left: Title + 3 Concrete Benefits */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:p-8">
                <div>
                  <p className="text-sm font-semibold text-[#14B8A6]">
                    {current.label}
                  </p>
                  <h3
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    {current.headline}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-white/75">
                    {current.description}
                  </p>

                  <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                    <p className="text-xs font-semibold tracking-wide text-white/60">
                      3 benefícios diretos desse modelo
                    </p>
                    <ul className="space-y-3.5">
                      {current.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14B8A6]/20 text-[#14B8A6]">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="text-sm leading-relaxed text-white/90">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white webup-gradient-btn whitespace-nowrap"
                  >
                    Quero um site assim
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right: Live Website Preview Frame for Selected Niche */}
              <div className="lg:col-span-7">
                <div className="h-full overflow-hidden rounded-2xl bg-white text-[#0B2447] shadow-2xl ring-1 ring-white/20 flex flex-col">
                  {/* Mock Browser Header */}
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex items-center gap-2 rounded-md bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200 max-w-[260px]">
                      <Search className="h-3 w-3 shrink-0 text-[#1E63D0]" aria-hidden="true" />
                      <span className="truncate">
                        Busca: “{current.googleQuery}”
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#1E63D0] hidden sm:inline">
                      Prévia do site
                    </span>
                  </div>

                  {/* Mock Site Hero */}
                  <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-slate-100/80">
                    <div>
                      {/* Simulated Business Top Bar */}
                      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                        <span className="font-display text-base sm:text-lg font-extrabold text-[#0B2447]">
                          {current.previewBrand}
                        </span>
                        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
                          <span className="hidden sm:inline">Serviços</span>
                          <span className="hidden sm:inline">Localização</span>
                          <span
                            className="rounded-full px-3.5 py-1.5 font-semibold text-white"
                            style={{ backgroundColor: current.accentHex }}
                          >
                            WhatsApp
                          </span>
                        </div>
                      </div>

                      {/* Simulated Hero Area */}
                      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-8">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <MapPin className="h-3.5 w-3.5 text-[#1E63D0]" aria-hidden="true" />
                            <span>Atendimento presencial e agendado</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                              5,0 no Google
                            </span>
                          </div>

                          <h4 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-[#0B2447] leading-tight">
                            {current.previewBrand}
                          </h4>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                            {current.previewTagline}. Atendimento humanizado e estrutura
                            preparada para receber você.
                          </p>

                          <div className="mt-5">
                            <a
                              href={WHATSAPP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02]"
                              style={{ backgroundColor: current.accentHex }}
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              {current.ctaText}
                            </a>
                          </div>
                        </div>

                        {/* Simulated Visual Accent Card */}
                        <div className="sm:col-span-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-xs font-semibold text-slate-500">
                            Canal rápido
                          </p>
                          <p className="mt-1 font-display text-sm font-bold text-[#0B2447]">
                            Resposta direta no WhatsApp
                          </p>
                          <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                            <p>Horário estendido</p>
                            <p>Localização no mapa</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Simulated Services Row */}
                    <div className="mt-8 border-t border-slate-200 pt-6">
                      <p className="text-xs font-semibold text-slate-500">
                        Serviços em destaque na página
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {current.services.map((service, idx) => (
                          <div
                            key={service}
                            className="rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-[#2563EB]/50"
                          >
                            <p className="font-mono text-xs font-semibold text-[#1E63D0] tabular-nums">
                              0{idx + 1}
                            </p>
                            <p className="mt-1 font-display text-sm font-bold text-[#0B2447]">
                              {service}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
