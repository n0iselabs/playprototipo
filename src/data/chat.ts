// Atendimento por assuntos: roda no aparelho, nada é enviado nem salvo. Todo caminho termina no WhatsApp.
import { areas, type Area } from "@/data/areas";

export type ChatNode = {
  question: string;
  answers: string[];
  options?: string[];
  whatsapp?: string;
  page?: { path: Area["path"]; label: string };
};

const HELLO = "Oi, PLAY! Vim pelo site";

export const chatNodes: Record<string, ChatNode> = {
  inicio: {
    question: "Voltar ao início",
    answers: ["Oi! Sobre o que você quer falar? Escolha abaixo ou escreva."],
    options: ["celulares", "conserto", "games", "acessorios", "eletronicos", "lojas", "pagamento"],
  },
  ...Object.fromEntries(
    areas.map((area) => [
      area.slug,
      {
        question: area.name,
        answers: [area.summary, area.intro],
        options: area.slug === "celulares" ? ["conserto", "inicio"] : ["pagamento", "inicio"],
        whatsapp: area.message,
        page: { path: area.path, label: `Ver a página de ${area.name.toLowerCase()}` },
      },
    ]),
  ),
  conserto: {
    question: "Assistência técnica",
    answers: [
      "A PLAY faz assistência de celulares e computadores.",
      "Mande o modelo e o defeito pelo WhatsApp para saber se dá para resolver.",
    ],
    options: ["lojas", "inicio"],
    whatsapp: `${HELLO}. Preciso de assistência. O aparelho e o problema são: `,
  },
  lojas: {
    question: "Onde ficam as lojas",
    answers: [
      "Loja Centro: Rua Prefeito Cido Franco, 87, no estacionamento do Supermercado Lourencine. Segunda a sábado, 9h às 20h.",
      "Há também a loja da Vila Niwa. Peça o endereço e o horário pelo WhatsApp.",
    ],
    options: ["pagamento", "inicio"],
    whatsapp: `${HELLO} e quero o endereço e o horário da loja.`,
  },
  pagamento: {
    question: "Pagamento e entrega",
    answers: [
      "Dá para parcelar em até 12x no cartão.",
      "A entrega é grátis. Envie bairro e cidade para confirmar a região e o prazo.",
    ],
    options: ["lojas", "inicio"],
    whatsapp: `${HELLO} e quero saber sobre pagamento e entrega. Sou de: `,
  },
};

const KEYWORDS: Record<string, string> = {
  celulares: "celular iphone apple xiaomi redmi realme aparelho smartphone lacrado",
  conserto:
    "conserto consertar concerto assistencia tela quebrou quebrada bateria defeito arrumar pc notebook",
  games: "game games jogo jogos ps5 playstation console controle videogame",
  acessorios: "acessorio capinha capa pelicula carregador cabo fone caixa som smartwatch relogio",
  eletronicos: "eletronico computador camera seguranca informatica",
  lojas: "loja endereco onde fica horario aberto domingo sabado",
  pagamento: "preco valor parcela parcelar cartao pix pagamento entrega frete envio cidade",
};

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Assuntos que combinam com o que a pessoa escreveu, do mais para o menos provável. */
export function findTopics(text: string): string[] {
  const words = normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 2);

  return Object.entries(KEYWORDS)
    .map(([id, list]) => {
      const keys = list.split(" ");
      const score = words.filter((word) =>
        keys.some((key) => key === word || (word.length >= 4 && key.startsWith(word))),
      ).length;
      return { id, score };
    })
    .filter((topic) => topic.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((topic) => topic.id);
}
