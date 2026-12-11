// Tipos compartidos (cliente y servidor).
export const accounts = ["lenompb", "lenom.es", "ambre.sinh"] as const;
export type Account = (typeof accounts)[number];

export type InstagramPost = {
  id: string;
  account?: Account; // desconocida en posts fijados por enlace
  permalink: string;
  kind: "text" | "image" | "embed";
  text?: string;
  caption?: string;
  image?: string; // media_url / thumbnail_url (modo API)
};

