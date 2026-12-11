import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MessageCircle,
  LayoutGrid,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import { INCLUDED_FEATURES, WHATSAPP_URL } from '../data/siteContent';

const FEATURE_ICONS: Record<string, typeof Search> = {
  google: Search,
  whatsapp: MessageCircle,
  design: LayoutGrid,
  fast: Zap,
  'no-fee': ShieldCheck,
};

export function IncludedSection() {
  const [selectedId, setSelectedId] = useState<string>(INCLUDED_FEATURES[0].id);
  const activeFeature =
    INCLUDED_FEATURES.find((item) => item.id === selectedId) ?? INCLUDED_FEATURES[0];
  const ActiveIcon = FEATURE_ICONS[activeFeature.id] ?? Search;

  return (
    <section id="incluido" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Institutional Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-sm font-semibold tracking-wide text-[#1E63D0] tabular-nums">
            01. O que está incluído
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2447] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Tudo o que o seu negócio precisa para aparecer bem e gerar contatos.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Clique em cada item abaixo para ver como estruturamos seu site do zero
            até a entrega.
          </p>
        </motion.div>

        {/* Interactive Split: Clickable Cards + Live Explanation Panel */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: 5 Clickable Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INCLUDED_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.id] ?? Search;
              const isSelected = feature.id === selectedId;
              const isLastOdd = index === INCLUDED_FEATURES.length - 1;

              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setSelectedId(feature.id)}
                  aria-pressed={isSelected}
                  className={`group relative text-left rounded-2xl p-6 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E63D0] ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  } ${
                    isSelected
                      ? 'bg-[#0B2447] text-white shadow-xl ring-2 ring-[#14B8A6] -translate-y-0.5'
                      : 'bg-slate-50/80 text-[#0B2447] border border-slate-200 hover:-translate-y-1 hover:bg-white hover:border-[#2563EB]/60 hover:shadow-[0_14px_30px_-10px_rgba(37,99,235,0.22)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#14B8A6] text-[#0B2447]'
                          : 'bg-white text-[#1E63D0] ring-1 ring-slate-200 group-hover:ring-[#2563EB]/40'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ChevronRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[#14B8A6] translate-x-0.5'
                          : 'text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight">
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-white/80' : 'text-slate-600'
                    }`}
                  >
                    {feature.shortLine}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Explanation Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2447] text-[#14B8A6]">
                      <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1E63D0]">
                        {activeFeature.previewLabel}
                      </p>
                      <h3 className="font-display text-xl font-extrabold text-[#0B2447]">
                        {activeFeature.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-slate-700">
                    {activeFeature.explanation}
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Na prática para o seu negócio
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#0B2447]">
                      {activeFeature.highlightPoint}
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-3 font-mono text-xs text-[#1E63D0]">
                      {activeFeature.previewSnippet}
                    </p>
                  </div>

                  <div className="mt-7">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white webup-gradient-btn whitespace-nowrap"
                    >
                      Quero meu site com tudo isso
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
