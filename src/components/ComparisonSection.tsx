import { motion } from 'motion/react';
import {
  Search,
  Instagram,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  XCircle,
} from 'lucide-react';

const WITHOUT_SITE_STEPS = [
  {
    icon: Search,
    title: 'Cliente pesquisa no Google',
    detail: 'Ele procura pelo serviço na sua cidade pronto para agendar ou contratar.',
  },
  {
    icon: Instagram,
    title: 'Encontra só um perfil solto',
    detail: 'Sem página própria, informações importantes ficam perdidas no meio das postagens.',
  },
  {
    icon: AlertCircle,
    title: 'Vai para o concorrente',
    detail: 'Quem aparece com site organizado transmite mais segurança e fecha a venda.',
  },
];

const WITH_SITE_STEPS = [
  {
    icon: Search,
    title: 'Encontra você no Google',
    detail: 'Sua empresa aparece com título claro, serviços organizados e visual profissional.',
  },
  {
    icon: CheckCircle2,
    title: 'Confia logo no primeiro acesso',
    detail: 'O cliente entende o que você faz em segundos, sem precisar procurar informações.',
  },
  {
    icon: MessageCircle,
    title: 'Chama direto no WhatsApp',
    detail: 'Um clique no botão leva o cliente pronto para conversar e agendar com você.',
  },
];

export function ComparisonSection() {
  return (
    <section id="comparativo" className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-sm font-semibold tracking-wide text-[#1E63D0] tabular-nums">
            03. Sem site x Com site
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2447] leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            A diferença entre perder clientes por falta de estrutura e receber contatos todo dia.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Compare o caminho que o cliente percorre quando busca pelo seu serviço
            na internet.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Sem site */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Cenário atual sem página própria
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0B2447]">
                    Sem site
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <XCircle className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-7 space-y-6">
                {WITHOUT_SITE_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                            0{idx + 1}
                          </span>
                          <h4 className="font-display text-base font-bold text-[#0B2447]">
                            {item.title}
                          </h4>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-rose-200/80 bg-rose-50/70 p-4">
              <p className="text-sm font-semibold text-rose-800">
                Resultado: o cliente só encontra o Instagram ou fecha com o concorrente que tem site.
              </p>
            </div>
          </motion.div>

          {/* Com site WebUp */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl bg-[#0B2447] p-7 sm:p-9 text-white shadow-xl ring-2 ring-[#14B8A6]"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <p className="text-xs font-semibold text-[#14B8A6]">
                    Presença profissional WebUp Sites
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                    Com site
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14B8A6] text-[#0B2447]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-7 space-y-6">
                {WITH_SITE_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#14B8A6]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#14B8A6] tabular-nums">
                            0{idx + 1}
                          </span>
                          <h4 className="font-display text-base font-bold text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-white/80">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-gradient-to-r from-[#1E63D0] to-[#14B8A6] p-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold">
                  Resultado: ele encontra você no Google e chama direto no WhatsApp.
                </p>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
