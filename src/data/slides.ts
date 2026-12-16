// Slides do topo. As imagens entram sozinhas ao salvar em src/assets/slides com o nome indicado:
// {id}-desktop e {id}-mobile (.webp, .png ou .jpg). Sem arquivo, aparece a montagem do código.
export const slides = [
  {
    id: "celulares",
    title: "Celulares lacrados, do jeito que você procura.",
    text: "iPhone, Xiaomi e Realme. Originais e com garantia.",
    action: "Ver celulares",
    to: "/celulares",
    message: "Oi, PLAY! Procuro um celular: ",
  },
  {
    id: "assistencia",
    title: "Celular, PC ou notebook com defeito?",
    text: "Assistência técnica PLAY. Conte o modelo e o que aconteceu.",
    action: "Ver assistência",
    to: "/celulares",
    message: "Oi, PLAY! Preciso de assistência. O aparelho e o problema são: ",
  },
  {
    id: "entrega",
    title: "Entrega grátis para a sua compra.",
    text: "Escolha pelo WhatsApp e consulte a região atendida.",
    action: "Ver acessórios",
    to: "/acessorios",
    message: "Oi, PLAY! Quero saber sobre a entrega grátis. Sou de: ",
  },
] as const;

const files = import.meta.glob<string>("/src/assets/slides/*.{webp,png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function slideImage(id: string, size: "desktop" | "mobile") {
  return Object.entries(files).find(([path]) => path.includes(`/${id}-${size}.`))?.[1];
}
