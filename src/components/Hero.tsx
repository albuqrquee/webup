import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Search,
  CheckCircle2,
} from 'lucide-react';
import {
  COUNTER_METRICS,
  LOGO_IMAGE_PATH,
  WHATSAPP_URL,
} from '../data/siteContent';

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    const duration = 1100;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function Hero() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden hero-animated-bg text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Logo, Upward Arrow Loop, Headline, Subtitle, CTAs */}
          <div className="lg:col-span-7">
            {/* Brand showcase + animated upward arrow */}
            <div className="mb-8 flex items-center gap-4">
              <div className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-2xl bg-white/10 p-1 ring-1 ring-white/25 shadow-lg">
                {!logoError ? (
                  <img
                    src={LOGO_IMAGE_PATH}
                    alt="Logo oficial WebUp Sites"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl bg-white text-[#0B2447] font-display font-extrabold text-sm">
                    WebUp
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"
                >
                  <ArrowUp className="h-5 w-5 text-[#14B8A6] animate-arrow-loop" />
                </div>
                <div>
                  <p className="font-display text-base font-bold tracking-tight text-white">
                    WebUp Sites
                  </p>
                  <p className="text-sm text-white/75">
                    Presença digital pronta para converter clientes
                  </p>
                </div>
              </div>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.06]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Seu negócio merece um site profissional.
            </h1>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/85">
              Sites prontos para clínicas, academias e escritórios aparecerem no
              Google e receberem mais clientes.
            </p>

            {/* Primary & Secondary Action */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-bold text-white webup-gradient-btn shadow-lg ring-1 ring-white/25 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Quero meu site
              </a>

              <a
                href="#nichos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ver modelos
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Animated Interactive Site Preview */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Browser Frame */}
              <div className="overflow-hidden rounded-2xl bg-white text-[#0B2447] shadow-2xl ring-1 ring-white/25">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <div className="flex items-center gap-2 rounded-md bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200">
                    <Search className="h-3.5 w-3.5 text-[#1E63D0]" aria-hidden="true" />
                    <span className="truncate">suaclinica.com.br</span>
                  </div>
                  <div className="w-8" aria-hidden="true" />
                </div>

                {/* Simulated Client Website Content */}
                <div className="p-5 sm:p-6 space-y-5">
                  {/* Google Visibility Strip */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <p className="text-xs font-medium text-[#1E63D0]">
                      Destaque nas buscas locais do Google
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#0B2447]">
                      Sua Empresa · Atendimento Imediato
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Site profissional, serviços claros e contato direto no WhatsApp.
                    </p>
                  </motion.div>

                  {/* Mini Hero inside Preview */}
                  <div className="rounded-xl bg-[#0B2447] p-5 text-white">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#14B8A6] font-semibold">
                          Site institucional pronto
                        </p>
                        <h2 className="mt-1.5 font-display text-lg font-bold leading-snug">
                          Confiança que gera novos agendamentos todos os dias
                        </h2>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <ArrowUp className="h-4 w-4 text-[#14B8A6] animate-arrow-loop" />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span className="text-xs text-white/75">
                        Aberto no celular e computador
                      </span>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#14B8A6] px-3.5 py-1.5 text-xs font-bold text-[#0B2447] transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
                      >
                        Chamar agora
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Checklist Preview */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-medium text-slate-700">
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                      <span>Carregamento rápido</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span>Zero manutenção</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Animated Counter Row below Hero Split */}
        <div className="mt-14 border-t border-white/15 pt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {COUNTER_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  <AnimatedCounter
                    target={metric.target}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-[#14B8A6]">
                  {metric.label}
                </p>
                <p className="mt-1 text-sm text-white/75">{metric.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
