// Contenido editable. Fuentes: mapa mental de la empresa, bio de @lenompb y lenompb.com.
// Todo lo marcado como "provisional" debe confirmarlo LENOM antes de publicar.

export const nav = [
  { href: "/about", es: "About us" },
  { href: "/what-we-do", es: "What we do" },
  { href: "/brands", es: "Our brands" },
  { href: "/monte-y-monte", es: "Monte y Monte" },
  { href: "/gallery", es: "Gallery" },
] as const;

export const tagline = ["Leemos la cultura,", "construimos comunicación."]; // bio de @lenompb

export const intro = "Agencia de comunicación, relaciones públicas y producción. CDMX — Madrid, desde 2007.";

// Provisional (copy propuesto, no es texto de LENOM)
export const manifesto =
  "Desde 2007, entre la Ciudad de México y Madrid, conectamos marcas con la cultura que importa: moda, belleza, joyería, diseño, gastronomía y entretenimiento.";

// Servicios y descripciones según lenompb.com (decisión de Sofia, 11 dic)
export const serviceDetails = [
  { name: "Relaciones Públicas", text: "Estrategia de medios, vocería y presencia editorial donde importa." },
  { name: "Branding", text: "Identidad visual y dirección creativa con sello propio." },
  { name: "Producción", text: "Eventos, lanzamientos y experiencias de principio a fin." },
  { name: "Digital", text: "Contenido, redes y estrategia online que conecta." },
  { name: "Influencer Marketing", text: "Voces relevantes que amplifican con autenticidad." },
  { name: "Análisis y Tendencias", text: "Inteligencia de mercado para anticiparte siempre." },
];
export const services = serviceDetails.map((s) => s.name);

// Sectores según lenompb.com
export const sectors = [
  { name: "Fashion", text: "Moda, pasarelas y campañas" },
  { name: "Beauty", text: "Belleza y cuidado personal" },
  { name: "Jewelry", text: "Joyería y relojería" },
  { name: "Consumer Brands", text: "Marcas de consumo y retail" },
  { name: "Design & Culture", text: "Diseño, arte y cultura" },
  { name: "Real Estate & Finance", text: "Inmobiliario y finanzas" },
  { name: "Life & Style", text: "Lifestyle y bienestar" },
  { name: "Entertainment", text: "Entretenimiento y espectáculo" },
];

// About (provisional: confirmar con LENOM)
export const about = {
  lead: "LENOM nace en enero de 2007 como agencia de servicios integrales de comunicación. Hoy trabaja desde la Ciudad de México y Madrid.",
  body: "Leemos la cultura para construir comunicación: relaciones públicas, branding, producción de eventos, digital e influencer marketing para marcas de moda, belleza, joyería, diseño, gastronomía y entretenimiento.",
};

export const igAccounts = [
  { handle: "lenompb", label: "LENOM · México", href: "https://www.instagram.com/lenompb/" },
  { handle: "lenom.es", label: "LENOM · España", href: "https://www.instagram.com/lenom.es/" },
  { handle: "ambre.sinh", label: "Ambre · socio de LENOM", href: "https://www.instagram.com/ambre.sinh/" },
];

export const offices = ["Ciudad de México", "Madrid"];
export const email = "elenlace@lenom-pb.com"; // confirmado por Sofia, 11 dic

export const socials = [
  { label: "Instagram @lenompb", href: "https://www.instagram.com/lenompb/" },
  { label: "Instagram @lenom.es", href: "https://www.instagram.com/lenom.es/" },
  { label: "Instagram @ambre.sinh", href: "https://www.instagram.com/ambre.sinh/" },
  { label: "LinkedIn", href: "https://mx.linkedin.com/company/lenom-poshbranding" },
];
