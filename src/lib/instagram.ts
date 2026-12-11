import "server-only";
import { cacheLife, cacheTag } from "next/cache";

/*
  Feed de Instagram de @lenompb, @lenom.es y @ambre.sinh.

  Modo API (definitivo): Instagram API with Instagram Login. Cada cuenta (Business o Creator)
  autoriza una vez y su token largo va en una variable de entorno del servidor:
    INSTAGRAM_TOKEN_LENOMPB, INSTAGRAM_TOKEN_LENOM_ES, INSTAGRAM_TOKEN_AMBRE_SINH
  El feed se cachea 1 hora. Los tokens duran 60 días: el cron diario los renueva (/api/cron/instagram).

  Mientras tanto: demo (textos reales de los 3 posts de @lenompb + huecos) o enlaces de posts
  concretos mostrados con el embed oficial (ver `pinned`).
*/

import { accounts, type Account, type InstagramPost } from "./instagram-types";
export { accounts };
export type { Account, InstagramPost };

const envKey = (a: Account) => `INSTAGRAM_TOKEN_${a.replace(".", "_").toUpperCase()}`;
const url = (a: Account) => `https://www.instagram.com/${a}/`;

// Enlaces de posts concretos (embed oficial, sin token). Pegar aquí: https://www.instagram.com/p/XXXX/
export const pinned: { account?: Account; permalink: string }[] = [
  { permalink: "https://www.instagram.com/p/Dgz-xzkR5UI/" },
  { permalink: "https://www.instagram.com/p/Dgz8e4xFqhK/" },
  { permalink: "https://www.instagram.com/p/DgsXlFXx4yH/" },
  { permalink: "https://www.instagram.com/p/C5BWo2KK4xl/" },
  { permalink: "https://www.instagram.com/p/DgxbbPIjIIl/" },
];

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

type ApiMedia = { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string };

async function fromApi(account: Account): Promise<InstagramPost[]> {
  const token = process.env[envKey(account)];
  if (!token) return [];
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const res = await fetch(`https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${token}`);
  if (!res.ok) {
    console.error("[instagram]", account, res.status);
    return [];
  }
  const { data } = (await res.json()) as { data: ApiMedia[] };
  return data.map((m) => ({
    id: m.id,
    account,
    permalink: m.permalink,
    kind: "image",
    caption: m.caption?.split("\n")[0]?.slice(0, 80),
    image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
  }));
}

// Intercala cuentas: lenompb, lenom.es, ambre.sinh, lenompb...
function interleave(lists: InstagramPost[][]) {
  const out: InstagramPost[] = [];
  for (let i = 0; i < Math.max(0, ...lists.map((l) => l.length)); i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

export async function getInstagramFeed(): Promise<{ posts: InstagramPost[]; isDemo: boolean }> {
  "use cache";
  cacheLife("hours");
  cacheTag("instagram");
  const live = interleave(await Promise.all(accounts.map(fromApi)));
  if (live.length) return { posts: live, isDemo: false };
  if (pinned.length) {
    return {
      posts: pinned.map((p, i) => ({ id: `pin${i}`, account: p.account, permalink: p.permalink, kind: "embed" })),
      isDemo: false,
    };
  }
  return { posts: demo, isDemo: true };
}

export const instagramTokenEnvKeys = accounts.map(envKey);

/** Enlaces de los posts fijados (se muestran en grande con el embed oficial). */
export const pinnedUrls = () => pinned.map((p) => p.permalink);
