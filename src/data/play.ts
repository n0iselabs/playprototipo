export const WHATSAPP_NUMBER = "5511960799787";
export const GENERAL_WHATSAPP_MESSAGE = "Oi, PLAY! Vim pelo site e quero fazer uma consulta.";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Celulares", to: "/celulares" },
  { label: "Games", to: "/games" },
  { label: "Acessórios", to: "/acessorios" },
  { label: "Eletrônicos", to: "/eletronicos" },
  { label: "Lojas", to: "/", hash: "lojas" },
] as const;

export const messages = {
  ps5: "Oi, PLAY! Quero um PS5. Sou da cidade de: ",
  jogo: "Oi, PLAY! Procuro o jogo: ",
  console: "Oi, PLAY! Procuro o console: ",
  celular: "Oi, PLAY! Procuro o celular: ",
  conserto: "Oi, PLAY! Preciso de assistência. O aparelho e o problema são: ",
};

import ps5Balcao from "@/assets/photos/ps5-balcao.webp";
import ps5Caixas from "@/assets/photos/ps5-caixas.webp";

export const games = [
  {
    title: "PS5",
    description: "Consoles, controle DualSense e pacotes com jogo. Pergunte o que está disponível.",
    action: "Quero um PS5",
    message: messages.ps5,
    photo: {
      src: ps5Balcao,
      alt: "PS5 com jogos e controle no balcão da PLAY",
      width: 287,
      height: 510,
    },
  },
  {
    title: "Jogos",
    description: "Diga qual você procura.",
    action: "Perguntar por um jogo",
    message: messages.jogo,
    photo: null,
  },
  {
    title: "Consoles e controles",
    description: "Conte o que você quer e veja o que há na loja.",
    action: "Consultar",
    message: messages.console,
    photo: { src: ps5Caixas, alt: "Caixas de PS5 expostas na PLAY", width: 382, height: 510 },
  },
] as const;

export const deliverySteps = [
  { number: "1", title: "Escolha", description: "Diga o produto que procura." },
  { number: "2", title: "Combine", description: "Valor, parcelas e endereço." },
  { number: "3", title: "Receba", description: "Entrega no ABC, ou retire na loja." },
];

export const faqItems = [
  {
    question: "Entregam na minha cidade?",
    answer: "A entrega é grátis. Envie seu bairro e cidade para confirmar a região e o prazo.",
  },
  {
    question: "Posso parcelar?",
    answer: "Sim, em até 12x no cartão. Os valores são informados no atendimento.",
  },
  {
    question: "Tem o jogo que eu procuro?",
    answer: "Mande o nome do jogo e o console para consultar.",
  },
  {
    question: "Vocês consertam PC e notebook?",
    answer:
      "A loja faz assistência de celulares e computadores. Mande o modelo e o defeito para saber se dá para resolver.",
  },
  {
    question: "E a garantia?",
    answer: "Pergunte o prazo e quem atende antes de fechar.",
  },
  {
    question: "Posso ver antes de comprar?",
    answer: "Pode. A loja Centro fica na Rua Prefeito Cido Franco, 87.",
  },
];

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=PLAY+Equipamentos+Eletr%C3%B4nicos+Rio+Grande+da+Serra";
export const INSTAGRAM_URL = "https://www.instagram.com/playequipamentoseletronicos/";
export const CENTRO_ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Rua+Prefeito+Cido+Franco+87+Rio+Grande+da+Serra+SP";
export const VILA_NIWA_MESSAGE = "Oi, PLAY! Qual o endereço e o horário da loja da Vila Niwa?";
