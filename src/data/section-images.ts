// Imagens opcionais das seções: salvar em src/assets/sections como games, acessorios ou eletronicos.
const files = import.meta.glob<string>("/src/assets/sections/*.{webp,png,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function sectionImage(id: "games" | "acessorios" | "acessorios-recorte" | "eletronicos") {
  return Object.entries(files).find(([path]) => path.includes(`/${id}.`))?.[1];
}
