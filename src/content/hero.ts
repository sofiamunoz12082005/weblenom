// Fotos del montaje del hero. Para cambiarlas: dejar las imágenes en /public/hero
// (más adelante llegarán desde la carpeta "Hero" de Google Drive) y listarlas aquí.
// Sin `src` se muestra un hueco gris marcado: nunca usamos fotos de stock.
export type HeroSlide = { src?: string; alt: string };

export const heroSlides: HeroSlide[] = [
  { src: "/office/oficina-ventanal.jpg", alt: "Oficina de LENOM en Ciudad de México" },
  { alt: "Evento LENOM 1" },
  { src: "/office/oficina-mesa.jpg", alt: "Mesa de trabajo de la oficina de LENOM" },
  { alt: "Evento LENOM 2" },
  { src: "/office/oficina-oso.jpg", alt: "Detalle de la oficina de LENOM" },
  { alt: "Evento LENOM 4" },
  { alt: "Evento LENOM 5" },
  { alt: "Evento LENOM 6" },
];

// Fotos reales de la oficina (CDMX), enviadas por Sofia el 11 dic.
export const officePhotos = [
  { src: "/office/oficina-ventanal.jpg", alt: "Oficina de LENOM en Ciudad de México" },
  { src: "/office/oficina-mesa.jpg", alt: "Mesa de trabajo de la oficina de LENOM" },
  { src: "/office/oficina-oso.jpg", alt: "Detalle de la oficina de LENOM" },
];
