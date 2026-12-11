import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  MessageCircle,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_IMAGE_PATH,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="duvidas" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-sm font-semibold tracking-wide text-[#1E63D0] tabular-nums">
            05. Dúvidas frequentes
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2447] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Respostas diretas antes de você pedir o seu site.
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#1E63D0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E63D0] rounded-lg"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold text-[#0B2447]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#1E63D0] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 sm:pl-9 pr-4 text-base leading-relaxed text-slate-600">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaAndFooter() {
  const [logoError, setLogoError] = useState(false);

  return (
    <>
      {/* Chamada final */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2447] via-[#1E63D0] to-[#14B8A6] py-20 sm:py-24 text-white">
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="mx-auto max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Site pronto. Sem custo de manutenção. Peça o seu sem compromisso.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-white/85">
              Converse diretamente com a WebUp Sites pelo WhatsApp e veja como
              podemos colocar o seu negócio em destaque no Google.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base sm:text-lg font-extrabold text-[#0B2447] shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-slate-50 whitespace-nowrap"
              >
                <MessageCircle className="h-5 w-5 text-[#14B8A6]" aria-hidden="true" />
                Chamar no WhatsApp {WHATSAPP_DISPLAY}
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#071933] text-white/80 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white">
                {!logoError ? (
                  <img
                    src={LOGO_IMAGE_PATH}
                    alt="Logo WebUp Sites"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-display text-xs font-extrabold text-[#0B2447]">
                    WebUp
                  </span>
                )}
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  WebUp Sites
                </p>
                <p className="text-xs text-white/60">
                  Sites profissionais para negócios locais
                </p>
              </div>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
            >
              <a href="#incluido" className="hover:text-white transition-colors">
                O que está incluído
              </a>
              <a href="#nichos" className="hover:text-white transition-colors">
                Para quem criamos
              </a>
              <a href="#comparativo" className="hover:text-white transition-colors">
                Comparativo
              </a>
              <a href="#como-funciona" className="hover:text-white transition-colors">
                Como funciona
              </a>
              <a href="#duvidas" className="hover:text-white transition-colors">
                Dúvidas
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#14B8A6] hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {WHATSAPP_DISPLAY}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#14B8A6] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/50">
            <p>© {new Date().getFullYear()} WebUp Sites. Todos os direitos reservados.</p>
            <p>Atendimento direto pelo WhatsApp para todo o Brasil.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button with Pulse Animation */}
      <div className="fixed bottom-5 right-5 z-50">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#14B8A6] animate-whatsapp-pulse pointer-events-none"
        />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a WebUp Sites pelo WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#1E63D0] to-[#14B8A6] text-white shadow-xl ring-2 ring-white transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2447]"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
