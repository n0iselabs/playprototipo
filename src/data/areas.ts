// Conteúdo das áreas. Só o que foi confirmado na pesquisa da loja ou citado em avaliações.
import bancadaAmpla from "@/assets/photos/bancada-ampla.webp";
import carregadores from "@/assets/photos/carregadores.webp";
import fones from "@/assets/photos/fones.webp";
import ps5Par from "@/assets/photos/ps5-par.webp";
import ringLight from "@/assets/photos/ring-light.webp";
import smartwatches from "@/assets/photos/smartwatches.webp";
import bancada from "@/assets/photos/bancada-assistencia.webp";
import entrada from "@/assets/photos/entrada-centro.webp";
import gamesNiwa from "@/assets/photos/games-vila-niwa.webp";
import parede from "@/assets/photos/parede-games-acessorios.webp";
import ps5Balcao from "@/assets/photos/ps5-balcao.webp";
import ps5Caixas from "@/assets/photos/ps5-caixas.webp";
import vitrine from "@/assets/photos/vitrine-celulares.webp";
import { messages } from "@/data/play";

export type Area = {
  slug: "celulares" | "games" | "acessorios" | "eletronicos";
  path: "/celulares" | "/games" | "/acessorios" | "/eletronicos";
  name: string;
  title: string;
  summary: string;
  intro: string;
  message: string;
  image: { src: string; alt: string };
  items: { title: string; text: string; message: string }[];
  gallery: { src: string; alt: string }[];
};

export const areas: Area[] = [
  {
    slug: "celulares",
    path: "/celulares",
    name: "Celulares",
    title: "Celulares: venda e assistência.",
    summary: "iPhone, Xiaomi e Realme, e conserto quando o seu der problema.",
    intro: "Aparelhos originais e lacrados, e assistência técnica na própria PLAY.",
    message: messages.celular,
    image: { src: vitrine, alt: "Vitrine de celulares da PLAY" },
    items: [
      {
        title: "iPhone",
        text: "Mande o modelo, a cor e a capacidade para consultar.",
        message: "Oi, PLAY! Procuro um iPhone: ",
      },
      {
        title: "Xiaomi e Realme",
        text: "Diga o modelo ou quanto pretende investir.",
        message: "Oi, PLAY! Procuro um Xiaomi ou Realme: ",
      },
      {
        title: "Assistência técnica",
        text: "Troca de tela e outros defeitos. Conte o que aconteceu.",
        message: messages.conserto,
      },
    ],
    gallery: [],
  },
  {
    slug: "games",
    path: "/games",
    name: "Games",
    title: "Games: consoles e jogos.",
    summary: "PS5, consoles, controles e jogos.",
    intro: "Pergunte pelo console ou pelo jogo que você quer.",
    message: messages.jogo,
    image: { src: ps5Balcao, alt: "PS5 com jogos no balcão da PLAY" },
    items: [
      { title: "PS5", text: "Consoles e pacotes com jogo.", message: messages.ps5 },
      { title: "Jogos", text: "Diga o título e o console.", message: messages.jogo },
      { title: "Controles e consoles", text: "Conte o que procura.", message: messages.console },
    ],
    gallery: [{ src: ps5Par, alt: "Caixas de PS5 e controle" }],
  },
  {
    slug: "acessorios",
    path: "/acessorios",
    name: "Acessórios",
    title: "Acessórios para o seu celular.",
    summary: "Capinhas, películas, carregadores, cabos, fones e smartwatches.",
    intro: "Diga o modelo do seu aparelho para achar o acessório certo.",
    message: "Oi, PLAY! Procuro um acessório: ",
    image: { src: parede, alt: "Parede de acessórios da PLAY" },
    items: [
      {
        title: "Capinhas e películas",
        text: "Informe o modelo do aparelho.",
        message: "Oi, PLAY! Preciso de capinha ou película para: ",
      },
      {
        title: "Carregadores e cabos",
        text: "Informe o aparelho ou o tipo de conector.",
        message: "Oi, PLAY! Preciso de carregador ou cabo para: ",
      },
      {
        title: "Fones, som e smartwatches",
        text: "Pergunte os modelos disponíveis.",
        message: "Oi, PLAY! Quero ver fones, caixas de som ou smartwatches: ",
      },
    ],
    gallery: [
      { src: parede, alt: "Parede de fones, cabos e carregadores" },
      { src: carregadores, alt: "Carregadores na caixa" },
      { src: fones, alt: "Estante de fones na loja Centro" },
      { src: smartwatches, alt: "Estante de smartwatches" },
    ],
  },
  {
    slug: "eletronicos",
    path: "/eletronicos",
    name: "Eletrônicos",
    title: "Eletrônicos e informática.",
    summary: "Computadores, câmeras de segurança e assistência para PC.",
    intro: "Conte o que você precisa e a loja diz o que dá para fazer.",
    message: "Oi, PLAY! Procuro um eletrônico: ",
    image: { src: entrada, alt: "Entrada da loja PLAY no Centro" },
    items: [
      {
        title: "Computadores",
        text: "Diga para que vai usar.",
        message: "Oi, PLAY! Procuro um computador para: ",
      },
      {
        title: "Câmeras de segurança",
        text: "Conte onde quer instalar ou monitorar.",
        message: "Oi, PLAY! Quero saber sobre câmeras de segurança: ",
      },
      {
        title: "Assistência para PC",
        text: "Mande o modelo e o defeito.",
        message: messages.conserto,
      },
    ],
    gallery: [
      { src: bancadaAmpla, alt: "Bancada de assistência para celular, PC e notebook" },
      { src: ringLight, alt: "Ring light na loja Vila Niwa" },
      { src: gamesNiwa, alt: "Prateleiras da loja Vila Niwa" },
      { src: entrada, alt: "Entrada da loja Centro" },
    ],
  },
];
