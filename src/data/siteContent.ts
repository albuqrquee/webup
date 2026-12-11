export const WHATSAPP_URL =
  'https://wa.me/5532984524391?text=Olá!%20Quero%20um%20site%20profissional%20para%20o%20meu%20negócio.';

export const WHATSAPP_DISPLAY = '(32) 98452-4391';
export const INSTAGRAM_URL = 'https://www.instagram.com/webup.site';
export const INSTAGRAM_HANDLE = '@webup.site';
export const LOGO_IMAGE_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_12.33.05_aedb9567.jpeg';

export interface IncludedFeature {
  id: string;
  title: string;
  shortLine: string;
  explanation: string;
  highlightPoint: string;
  previewLabel: string;
  previewSnippet: string;
}

export const INCLUDED_FEATURES: IncludedFeature[] = [
  {
    id: 'google',
    title: 'Destaque no Google',
    shortLine: 'Estrutura pensada para quem busca pelo seu serviço na sua cidade.',
    explanation:
      'Seu site é entregue com títulos claros, velocidade otimizada e estrutura amigável para o Google. Quando alguém pesquisar pelo seu serviço na sua região, sua empresa aparece com autoridade profissional.',
    highlightPoint: 'Estrutura pronta para buscas locais e integração com Perfil da Empresa no Google.',
    previewLabel: 'Resultado de busca local',
    previewSnippet: 'Clínica e Negócio Local · Aberto agora · Agendamento via WhatsApp',
  },
  {
    id: 'whatsapp',
    title: 'Botão de WhatsApp',
    shortLine: 'O visitante clica e cai direto na conversa com você, sem formulários longos.',
    explanation:
      'Todos os pontos estratégicos do site levam o cliente diretamente para o seu WhatsApp com mensagem pronta. Menos barreiras entre a visita e o primeiro contato comercial.',
    highlightPoint: 'Botões de contato visíveis no celular e no computador com resposta imediata.',
    previewLabel: 'Atalho direto de atendimento',
    previewSnippet: '“Olá! Vi seu site e gostaria de agendar um horário.”',
  },
  {
    id: 'design',
    title: 'Design profissional',
    shortLine: 'Visual limpo, moderno e feito para passar confiança logo nos primeiros segundos.',
    explanation:
      'Nada de páginas genéricas ou amadoras. Criamos uma apresentação institucional clara, com a identidade visual do seu negócio, leitura confortável e foco total em transmitir credibilidade.',
    highlightPoint: 'Adaptação automática para telas de celular, tablet e computador.',
    previewLabel: 'Apresentação institucional',
    previewSnippet: 'Layout sob medida com cores, serviços e diferenciais do seu negócio.',
  },
  {
    id: 'fast',
    title: 'Site pronto e rápido',
    shortLine: 'Entrega ágil para você colocar seu endereço digital no ar sem dor de cabeça.',
    explanation:
      'Cuidamos de toda a montagem, organização das informações e carregamento leve. Você não precisa entender de programação nem perder semanas configurando ferramentas complicadas.',
    highlightPoint: 'Carregamento instantâneo para não perder clientes com internet móvel.',
    previewLabel: 'Velocidade e praticidade',
    previewSnippet: 'Páginas leves que abrem rápido mesmo no 4G do celular.',
  },
  {
    id: 'no-fee',
    title: 'Sem custo de manutenção',
    shortLine: 'Sem mensalidade surpresa para manter sua página funcionando no ar.',
    explanation:
      'Você recebe seu site pronto sem precisar pagar taxas mensais de manutenção para mantê-lo ativo. Transparência total desde o primeiro contato para o seu negócio crescer com previsibilidade.',
    highlightPoint: 'Investimento claro, sem cobranças recorrentes de manutenção.',
    previewLabel: 'Modelo transparente',
    previewSnippet: 'Seu site no ar com zero mensalidade de manutenção.',
  },
];

export interface NicheTabItem {
  id: string;
  label: string;
  previewBrand: string;
  previewTagline: string;
  headline: string;
  description: string;
  benefits: [string, string, string];
  services: [string, string, string];
  accentHex: string;
  googleQuery: string;
  ctaText: string;
}

export const NICHE_TABS: NicheTabItem[] = [
  {
    id: 'dentistas',
    label: 'Dentistas',
    previewBrand: 'Odonto Prime Clínica',
    previewTagline: 'Odontologia estética, implantes e prevenção',
    headline: 'Site que transforma buscas por dentista em avaliações agendadas.',
    description:
      'Apresente seus tratamentos com clareza, destaque a equipe e facilite o agendamento direto pelo WhatsApp para pacientes da sua região.',
    benefits: [
      'Destaque para tratamentos principais como implantes, lentes e ortodontia',
      'Botão direto para agendar avaliação no WhatsApp em um toque',
      'Presença organizada no Google para quem procura dentista perto de casa',
    ],
    services: ['Implantes Dentários', 'Clareamento & Lentes', 'Ortodontia Digital'],
    accentHex: '#14B8A6',
    googleQuery: 'dentista perto de mim',
    ctaText: 'Agendar avaliação',
  },
  {
    id: 'academias',
    label: 'Academias',
    previewBrand: 'Movimento Studio Fitness',
    previewTagline: 'Musculação, funcional e acompanhamento dedicado',
    headline: 'Atraia novos alunos todos os dias com planos e horários fáceis de ver.',
    description:
      'Mostre sua estrutura, modalidades, horários de funcionamento e convide interessados a marcarem uma aula experimental direto no WhatsApp.',
    benefits: [
      'Exposição clara das modalidades, diferenciais e grade de horários',
      'Convite direto para aula experimental sem formulários complicados',
      'Visual forte que valoriza o ambiente da academia no celular',
    ],
    services: ['Musculação Orientada', 'Treino Funcional', 'Avaliação Física'],
    accentHex: '#2563EB',
    googleQuery: 'academia no bairro',
    ctaText: 'Agendar aula experimental',
  },
  {
    id: 'estetica',
    label: 'Estética e Beleza',
    previewBrand: 'Harmonia Clínica Estética',
    previewTagline: 'Cuidados faciais, corporais e atendimento personalizado',
    headline: 'Visual sofisticado à altura dos seus procedimentos e atendimento.',
    description:
      'Organize cada procedimento com explicações simples e passe segurança imediata para quem busca cuidado estético com seriedade.',
    benefits: [
      'Catálogo limpo de procedimentos faciais e corporais',
      'Estética visual refinada que eleva a percepção de valor da clínica',
      'Atalho imediato para tirar dúvidas e reservar horário no WhatsApp',
    ],
    services: ['Limpeza de Pele', 'Harmonização Facial', 'Drenagem & Corporal'],
    accentHex: '#1E63D0',
    googleQuery: 'clínica de estética',
    ctaText: 'Reservar horário',
  },
  {
    id: 'advocacia',
    label: 'Advocacia',
    previewBrand: 'Aliança & Rocha Advocacia',
    previewTagline: 'Atuação estratégica e atendimento jurídico transparente',
    headline: 'Autoridade institucional para clientes que buscam segurança jurídica.',
    description:
      'Apresente suas áreas de atuação com sobriedade, linguagem acessível e um canal direto para o primeiro atendimento sem ruídos.',
    benefits: [
      'Organização clara das áreas de atuação do escritório',
      'Layout sóbrio e confiável alinhado à postura jurídica profissional',
      'Contato rápido pelo WhatsApp para triagem e agendamento de consulta',
    ],
    services: ['Direito Civil', 'Direito Trabalhista', 'Consultoria Empresarial'],
    accentHex: '#0B2447',
    googleQuery: 'escritório de advocacia',
    ctaText: 'Solicitar atendimento',
  },
  {
    id: 'veterinarias',
    label: 'Veterinárias',
    previewBrand: 'Cuidar Pet Veterinária',
    previewTagline: 'Consultas, vacinas, exames e carinho em cada atendimento',
    headline: 'Tutores encontram sua clínica na hora que o pet mais precisa.',
    description:
      'Deixe endereço, horários, especialidades e botão de WhatsApp bem visíveis para quem procura atendimento veterinário confiável no Google.',
    benefits: [
      'Destaque para consultas, vacinação, banho e atendimento de urgência',
      'Acesso imediato ao WhatsApp e localização pelo celular do tutor',
      'Comunicação acolhedora que transmite cuidado e profissionalismo',
    ],
    services: ['Consultas Clínicas', 'Vacinas & Prevenção', 'Exames Laboratoriais'],
    accentHex: '#14B8A6',
    googleQuery: 'clínica veterinária 24h',
    ctaText: 'Falar com a clínica',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: '1. Chama no WhatsApp',
    description:
      'Você manda uma mensagem rápida contando qual é o seu negócio, sua cidade e o que gostaria de destacar para os clientes.',
    detail: 'Atendimento direto e sem burocracia.',
  },
  {
    number: '02',
    title: '2. A gente monta a ideia do seu site',
    description:
      'Organizamos os textos, a estrutura das seções, as cores e os botões de contato para apresentar sua empresa da melhor forma.',
    detail: 'Você acompanha e aprova cada detalhe.',
  },
  {
    number: '03',
    title: '3. Seu site fica pronto para receber clientes',
    description:
      'Publicamos a página otimizada para o Google, funcionando perfeitamente no celular e conectada direto ao seu WhatsApp.',
    detail: 'Pronto para compartilhar e converter.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'included',
    question: 'O que está incluído no site?',
    answer:
      'Você recebe um site profissional completo e responsivo (funciona no celular e no computador), com apresentação dos seus serviços, estrutura preparada para aparecer no Google, design institucional moderno e botão direto para o seu WhatsApp.',
  },
  {
    id: 'timeline',
    question: 'Quanto tempo leva para ficar pronto?',
    answer:
      'O processo é ágil: após entendermos o seu negócio pelo WhatsApp e alinharmos as informações principais, montamos a proposta visual e colocamos seu site no ar em poucos dias.',
  },
  {
    id: 'maintenance',
    question: 'Tem custo de manutenção mensal?',
    answer:
      'Não. Na WebUp Sites você conta com entrega do site pronto sem custo mensal de manutenção, garantindo previsibilidade total para o seu negócio.',
  },
  {
    id: 'order',
    question: 'Como faço para pedir o meu?',
    answer:
      'Basta clicar em qualquer botão "Quero meu site" aqui na página para abrir nosso WhatsApp (32) 98452-4391. Conversamos sobre o seu segmento e já iniciamos a ideia do seu projeto sem compromisso.',
  },
];

export const COUNTER_METRICS = [
  {
    target: 120,
    prefix: '+',
    suffix: '',
    label: 'sites entregues',
    sublabel: 'Projetos publicados para negócios locais',
  },
  {
    target: 15,
    prefix: '+',
    suffix: '',
    label: 'nichos atendidos',
    sublabel: 'Clínicas, academias, escritórios e serviços',
  },
  {
    target: 100,
    prefix: '',
    suffix: '%',
    label: 'pronto para o Google',
    sublabel: 'Estrutura pensada para buscas regionais',
  },
];
