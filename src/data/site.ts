/**
 * Dados reais do Bistrô Ipê da Mata, levantados em 02/12/2026 a partir do
 * Goomer, do Instagram @ipedamatabistrooficial e do Linktree oficial.
 * Tudo marcado com "CONFIRMAR" precisa de validação do cliente antes de publicar.
 */

export const site = {
  name: "Bistrô Ipê da Mata",
  shortName: "Ipê da Mata",
  motto: "Onde a natureza inspira o sabor.",
  subMotto: "Culinária que une o rústico e o refinado.",
  positioning: "Um novo conceito em à la carte",
  description:
    "Massas, frutos do mar e grelhados de carnes nobres, em um espaço amplo e reservado, para atender a todos com um atendimento de excelência.",
  address: {
    street: "Rua Maria Eulina Quintela Brandão, 77-B",
    district: "Antares",
    city: "Maceió",
    state: "AL",
    zip: "57048-440",
  },
  mapsQuery:
    "Rua Maria Eulina Quintela Brandão, 77-B, Antares, Maceió, AL, 57048-440",
} as const;

export const links = {
  /** Link oficial de reservas (Linktree). Não há número de telefone confirmado. */
  whatsapp: "https://wa.me/message/PMDWPC2KXZBVF1",
  goomer: "https://bistro-ipe-da-mata.goomer.app/menu",
  ifood:
    "https://www.ifood.com.br/delivery/maceio-al/pizzaria-bistro-ipe-da-mata-antares/08a7af2e-110e-40f5-a54f-da64743e305a?UTM_Medium=share",
  /** CONFIRMAR: o Linktree lista a 99Food, mas o link direto não foi capturado. Usa o Linktree como ponte. */
  food99: "https://linktr.ee/BISTROIPEDAMATA",
  instagram: "https://www.instagram.com/ipedamatabistrooficial/",
  linktree: "https://linktr.ee/BISTROIPEDAMATA",
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.mapsQuery,
  )}`,
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapsQuery,
  )}&output=embed`,
} as const;

export type HoursRow = {
  label: string;
  /** 0 = domingo … 6 = sábado */
  days: readonly number[];
  open: string;
  close: string;
};

export const hours: readonly HoursRow[] = [
  { label: "Terça a quinta", days: [2, 3, 4], open: "18:00", close: "23:00" },
  { label: "Sexta", days: [5], open: "18:00", close: "24:00" },
  { label: "Sábado", days: [6], open: "11:00", close: "16:00" },
  { label: "Domingo", days: [0], open: "11:00", close: "16:00" },
];

/** CONFIRMAR: segunda-feira não consta no Goomer; presumimos fechado. */
export const mondayNote = "Segunda: fechado (CONFIRMAR com o restaurante)";

export const payments = {
  debit: ["Visa", "Mastercard", "Maestro", "Elo"],
  credit: ["Visa", "Mastercard", "Maestro", "Hipercard", "Amex", "Diners", "Elo"],
  cash: true,
} as const;

export const pillars = [
  {
    n: "01",
    title: "Massas",
    line: "Penne, fettuccine ou espaguete de 200 g, com camarão, salmão em crosta de panko ou filé ao pesto.",
    dishes: "Salmão Ipê da Mata · Camarão ao molho branco · Filé ao molho pesto",
    price: "a partir de R$ 49,90",
    img: "/images/prato-massa.jpg",
    imgAlt: "Massa cremosa com camarões e tomate",
  },
  {
    n: "02",
    title: "Frutos do mar",
    line: "Camarão quatro queijos, salmão à la meunière e a peixada da casa com pirão.",
    dishes: "Camarão quatro queijos · Salmão ao molho de maracujá · Peixada Ipê da Mata",
    price: "a partir de R$ 74,90",
    img: "/images/prato-mar.jpg",
    imgAlt: "Prato com salmão, camarões e batatas fritas",
  },
  {
    n: "03",
    title: "Carnes nobres",
    line: "Filé alto grelhado, carne de sol com queijo coalho e picanha importada para dividir.",
    dishes: "Filé ao molho madeira · Carne de sol · Picanha importada",
    price: "a partir de R$ 64,90",
    img: "/images/prato-carne.jpg",
    imgAlt: "Carne grelhada com vinagrete, farofa e arroz",
  },
] as const;

export const dishTape = [
  "Camarão paixão da mata",
  "Risoto Ipê da Mata",
  "Salmão ao molho de maracujá",
  "Peixada Ipê da Mata",
  "Carne de sol",
  "Picanha importada",
  "Filé à parmegiana",
  "Torta de limão",
] as const;

export const stats = [
  { value: "23", unit: "categorias", note: "do risoto ao espumante, no cardápio" },
  { value: "49,90", unit: "R$", note: "menu completo, terça e quarta à noite" },
  { value: "110", unit: "R$", note: "por pessoa, no pacote de eventos" },
] as const;

/**
 * `src` = foto real do Instagram oficial do restaurante (em /public/images).
 * Sem `src`, o PhotoSlot mostra um placeholder etiquetado. CONFIRMAR: jardim e bambu ainda sem foto.
 */
export const ambience: readonly {
  id: string;
  title: string;
  text: string;
  tone: "wood" | "garden" | "flowers" | "light" | "table" | "bamboo";
  src?: string;
  alt?: string;
}[] = [
  { id: "madeira", title: "Madeira", text: "Mesas e paredes de madeira que guardam o calor da noite.", tone: "wood", src: "/images/mesa-madeira.jpg", alt: "Mesa de madeira com prato de carne grelhada e acompanhamentos" },
  { id: "jardim", title: "Jardim", text: "Verde ao redor, com espaço amplo e reservado.", tone: "garden" },
  { id: "luz-flores", title: "Luz e flores brancas", text: "Lâmpadas penduradas sobre arranjos de copo-de-leite.", tone: "flowers", src: "/images/luz-e-flores.jpg", alt: "Mesa decorada com flores brancas e lâmpadas penduradas" },
  { id: "mesa", title: "Mesa posta", text: "Taças, pétalas e luz baixa para quem celebra.", tone: "table", src: "/images/mesa-posta.jpg", alt: "Taça de vinho sendo servida em mesa posta com pétalas" },
  { id: "bambu", title: "Bambu", text: "Texturas naturais que fazem o salão respirar.", tone: "bamboo" },
];

export const events = {
  kinds: ["Casamentos", "Batizados", "Noivados", "Confraternizações"],
  price: "110",
  includes: ["Menu completo", "Bebidas não alcoólicas", "Mesa posta"],
  note: "Menu especial à la carte a combinar: massas, pizzas, filés, frutos do mar, entradinhas e muito mais.",
  /** CONFIRMAR: datas e capacidade não foram divulgadas. */
  footnote: "Consulte as datas disponíveis.",
} as const;

export const promos = [
  {
    id: "menu-completo",
    title: "Menu Completo",
    days: [2, 3],
    dayLabel: "Terça e quarta",
    when: "no jantar",
    from: "49,90",
    detail: "Entrada + prato principal + sobremesa.",
    fine: "Peça um prato individual e ganhe entrada e sobremesa individuais (conforme a arte divulgada).",
    confirm: false,
  },
  {
    id: "executivos",
    title: "Executivos",
    days: [] as number[],
    dayLabel: "Dias e horários",
    when: "CONFIRMAR",
    from: "49,90",
    detail: "Pratos executivos a partir de R$ 49,90.",
    fine: "CONFIRMAR dias e horários dos executivos com o restaurante.",
    confirm: true,
  },
] as const;
