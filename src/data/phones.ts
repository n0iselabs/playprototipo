// EXEMPLO para aprovação do formato. Trocar por modelos reais antes de publicar.
export const phones = [1, 2, 3, 4, 5, 6].map((number) => ({
  id: `modelo-${number}`,
  name: `Modelo ${number}`,
  tone: (number - 1) % 3,
}));
