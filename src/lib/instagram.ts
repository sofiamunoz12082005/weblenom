// Feed de Instagram.
// Ahora: datos de demo (textos reales de los 3 posts de @lenompb + huecos para @lenom.es).
// Después: Instagram API with Instagram Login (cuenta Business/Creator + autorización de LENOM),
// con el token en variables de entorno del servidor y caché de 1 hora.

export type InstagramPost = {
  id: string;
  account: "lenompb" | "lenom.es";
  permalink: string;
  kind: "text" | "image";
  text?: string;
  caption?: string;
};

const demo: InstagramPost[] = [
  { id: "p1", account: "lenompb", kind: "text", text: "We are all Lenom", permalink: "https://www.instagram.com/lenompb/" },
  { id: "e1", account: "lenom.es", kind: "image", caption: "Evento", permalink: "https://www.instagram.com/lenom.es/" },
  { id: "p2", account: "lenompb", kind: "text", text: "En nombre de otro", permalink: "https://www.instagram.com/lenompb/" },
  { id: "e2", account: "lenom.es", kind: "image", caption: "Producción", permalink: "https://www.instagram.com/lenom.es/" },
  { id: "p3", account: "lenompb", kind: "text", text: "There is no person without a world. — Anne Carson", permalink: "https://www.instagram.com/lenompb/" },
  { id: "e3", account: "lenom.es", kind: "image", caption: "Cena", permalink: "https://www.instagram.com/lenom.es/" },
  { id: "e4", account: "lenom.es", kind: "image", caption: "Instalación", permalink: "https://www.instagram.com/lenom.es/" },
  { id: "e5", account: "lenom.es", kind: "image", caption: "Lanzamiento", permalink: "https://www.instagram.com/lenom.es/" },
];

export async function getInstagramFeed(): Promise<{ posts: InstagramPost[]; isDemo: boolean }> {
  return { posts: demo, isDemo: true };
}
