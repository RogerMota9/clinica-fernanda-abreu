export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  area: string;
  description: string;
  evaluationSteps: string[];
}

export interface ResultRecord {
  id: string;
  category: 'facial' | 'corporal';
  categoryLabel: string;
  title: string;
  image: string;
  alt: string;
}

export const PROFESSIONAL_INFO = {
  name: 'Fernanda Abreu',
  specialty: 'Estética Integrativa',
  city: 'Uruguaiana',
  motto: 'Trato a causa, não só a queixa',
  experienceYears: '12 anos',
  instagramHandle: '@fernandaabreuesteticista',
  instagramUrl: 'https://www.instagram.com/fernandaabreuesteticista/',
  instagramPosts: '743',
  instagramFollowers: '3.624',
  portraitImage: '/assets/aistudio/image_a4280e11.png',
  whatsappNumberRaw: '555599541655',
  whatsappFormatted: '+55 55 9954-1655',
  whatsappShort: '(55) 9954-1655',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Olá, Fernanda! Gostaria de agendar uma avaliação em Estética Integrativa.';
  return `https://wa.me/${PROFESSIONAL_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export const PILLARS = [
  {
    title: '12 anos de experiência',
    text: 'Prática clínica consolidada em Uruguaiana com acompanhamento próximo.',
  },
  {
    title: 'Referência em Criolipólise',
    text: 'Protocolos corporais conduzidos com critério técnico e individualidade.',
  },
  {
    title: 'Estética Integrativa Facial',
    text: 'Cuidado facial que respeita a fisiologia e o equilíbrio da pele.',
  },
  {
    title: 'Da causa à queixa',
    text: 'Avaliação criteriosa para entender a origem de cada alteração estética.',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'criolipolise',
    number: '01',
    title: 'Criolipólise',
    area: 'Protocolo Corporal',
    description:
      'Referência em Criolipólise com planejamento individualizado para contorno corporal, respeitando a anatomia e o ritmo de resposta de cada paciente.',
    evaluationSteps: [
      'Avaliação presencial da região e da composição corporal',
      'Definição segura de parâmetros e estratégia integrativa',
      'Acompanhamento da evolução clínica após o procedimento',
    ],
  },
  {
    id: 'estetica-facial',
    number: '02',
    title: 'Estética Integrativa Facial',
    area: 'Saúde da Pele',
    description:
      'Tratamento facial conduzido sob a ótica integrativa, investigando a causa das alterações cutâneas para restaurar equilíbrio, textura e luminosidade.',
    evaluationSteps: [
      'Análise minuciosa da barreira cutânea e histórico da pele',
      'Conduta personalizada para uniformidade, textura e viço',
      'Orientação de rotina domiciliar alinhada ao seu dia a dia',
    ],
  },
  {
    id: 'protocolo-personalizado',
    number: '03',
    title: 'Protocolo Personalizado',
    area: 'Avaliação Sob Medida',
    description:
      'Cada organismo responde de forma única. Após avaliação presencial, o plano terapêutico é estruturado sob medida para a sua necessidade real.',
    evaluationSteps: [
      'Escuta clínica para compreender a queixa principal e sua origem',
      'Associação criteriosa de recursos conforme o objetivo traçado',
      'Cronograma claro de sessões e reavaliação periódica',
    ],
  },
];

export const RESULT_RECORDS: ResultRecord[] = [
  {
    id: 'facial-01',
    category: 'facial',
    categoryLabel: 'Estética Integrativa Facial',
    title: 'Uniformidade, textura e luminosidade da pele',
    image: '/assets/aistudio/image_d4de3200.png',
    alt: 'Antes e depois de tratamento em Estética Integrativa Facial realizado por Fernanda Abreu',
  },
  {
    id: 'corporal-01',
    category: 'corporal',
    categoryLabel: 'Protocolo Personalizado',
    title: 'Remodelação de contorno abdominal e flancos',
    image: '/assets/aistudio/image_690258ba.png',
    alt: 'Antes e depois de protocolo corporal personalizado realizado por Fernanda Abreu',
  },
  {
    id: 'corporal-02',
    category: 'corporal',
    categoryLabel: 'Protocolo Personalizado',
    title: 'Redução de medidas em protocolo individual',
    image: '/assets/aistudio/image_9d434a6e.png',
    alt: 'Antes e depois de protocolo personalizado corporal realizado por Fernanda Abreu',
  },
];
