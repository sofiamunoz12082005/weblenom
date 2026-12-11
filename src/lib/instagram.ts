// Feed de Instagram de las cuentas de LENOM.
// Ahora: datos de demo (textos reales de los 3 posts de @lenompb + huecos para el resto).
// Después: Instagram API with Instagram Login. Cada cuenta (Business o Creator) autoriza
// una vez; los tokens van en el servidor y el feed se cachea 1 hora.

export const accounts = ["lenompb", "lenom.es", "ambre.sinh"] as const;
export type Account = (typeof accounts)[number];

export type InstagramPost = {
  id: string;
  account: Account;
  permalink: string;
  kind: "text" | "image";
  text?: string; // posts tipográficos de @lenompb
  caption?: string;
};

const url = (a: Account) => `https://www.instagram.com/${a}/`;

const demo: InstagramPost[] = [
  { id: "p1", account: "lenompb", kind: "text", text: "We are all Lenom", permalink: url("lenompb") },
  { id: "e1", account: "lenom.es", kind: "image", caption: "Evento", permalink: url("lenom.es") },
  { id: "a1", account: "ambre.sinh", kind: "image", caption: "Gastronomía", permalink: url("ambre.sinh") },
  { id: "p2", account: "lenompb", kind: "text", text: "En nombre de otro", permalink: url("lenompb") },
  { id: "e2", account: "lenom.es", kind: "image", caption: "Cena", permalink: url("lenom.es") },
  { id: "a2", account: "ambre.sinh", kind: "image", caption: "Restaurante", permalink: url("ambre.sinh") },
  { id: "p3", account: "lenompb", kind: "text", text: "There is no person without a world. — Anne Carson", permalink: url("lenompb") },
  { id: "e3", account: "lenom.es", kind: "image", caption: "Instalación", permalink: url("lenom.es") },
  { id: "a3", account: "ambre.sinh", kind: "image", caption: "Chef", permalink: url("ambre.sinh") },
];

export async function getInstagramFeed(): Promise<{ posts: InstagramPost[]; isDemo: boolean }> {
  return { posts: demo, isDemo: true };
}
