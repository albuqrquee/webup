import { motion } from 'motion/react';
import { MessageCircle, PenTool, Rocket, ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, WHATSAPP_URL } from '../data/siteContent';

const STEP_ICONS = [MessageCircle, PenTool, Rocket];

export function ProcessSection() {
  return (
    <section id="como-funciona" className="bg-[#0B2447] text-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-sm font-semibold tracking-wide text-[#14B8A6] tabular-nums">
              04. Como funciona
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Três passos simples para colocar seu site no ar sem complicação.
            </h2>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white webup-gradient-btn whitespace-nowrap shrink-0"
          >
            Começar pelo WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* 3 Numbered Steps */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? MessageCircle;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#14B8A6]/60 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-3xl font-bold text-[#14B8A6] tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-[#14B8A6] group-hover:text-[#0B2447]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    {step.description}
                  </p>
                </div>

                <p className="mt-7 border-t border-white/10 pt-4 text-xs font-semibold text-[#14B8A6]">
                  {step.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
