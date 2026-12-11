// Fotos del montaje del hero. Para cambiarlas: dejar las imágenes en /public/hero
// (más adelante llegarán desde la carpeta "Hero" de Google Drive) y listarlas aquí.
// Sin `src` se muestra un hueco gris marcado: nunca usamos fotos de stock.
export type HeroSlide = { src?: string; alt: string };

export const heroSlides: HeroSlide[] = [
  { alt: "Evento LENOM 1" },
  { alt: "Evento LENOM 2" },
  { alt: "Evento LENOM 3" },
  { alt: "Evento LENOM 4" },
  { alt: "Evento LENOM 5" },
  { alt: "Evento LENOM 6" },
];
