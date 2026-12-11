import type { InstagramPost } from "@/lib/instagram-types";

// Rejilla de los últimos posts. Cada post enlaza a su publicación original.
export default function InstagramGrid({ posts, isDemo }: { posts: InstagramPost[]; isDemo: boolean }) {
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {posts.slice(0, 9).map((p) => (
          <li key={p.id}>
            {p.kind === "embed" ? (
              <iframe src={`${p.permalink.replace(/\/$/, "")}/embed`} title={`Post de @${p.account}`} loading="lazy" className="aspect-[4/5] w-full border-0" />
            ) : (
              <a href={p.permalink} target="_blank" rel="noreferrer" data-cursor="Ver" className={`group relative flex aspect-square items-center justify-center overflow-hidden p-6 text-center ${p.kind === "text" ? "border border-line" : "bg-[#cfcbc3]"}`}>
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.caption ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                {p.kind === "text" && <span className="text-[11px] uppercase tracking-wider">{p.text}</span>}
                <span className="label absolute bottom-3 left-3 bg-paper/90 px-2 py-1">@{p.account}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
      {isDemo && <p className="label mt-4 text-mute">Demo · los posts reales aparecen al conectar la API de Instagram</p>}
    </>
  );
}
