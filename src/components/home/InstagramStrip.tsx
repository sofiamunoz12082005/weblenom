import type { InstagramPost } from "@/lib/instagram";

// Cinta de Instagram que corre sola. Cada post enlaza a su publicación original.
export default function InstagramStrip({ posts, isDemo }: { posts: InstagramPost[]; isDemo: boolean }) {
  const loop = [...posts, ...posts];
  return (
    <div className="flex items-center gap-5 border-t border-line bg-paper py-3 pl-5 md:pl-10">
      <a href="https://www.instagram.com/lenom.es/" target="_blank" rel="noreferrer" className="shrink-0">
        <span className="label block">Instagram</span>
        <span className="label block text-mute">@lenompb · @lenom.es{isDemo && " · demo"}</span>
      </a>
      <div className="relative flex-1 overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)" }}>
        <ul className="flex w-max gap-2 [animation:marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {loop.map((p, i) => (
            <li key={`${p.id}-${i}`}>
              <a
                href={p.permalink}
                target="_blank"
                rel="noreferrer"
                data-cursor="Ver"
                aria-hidden={i >= posts.length}
                tabIndex={i >= posts.length ? -1 : 0}
                className={`flex h-20 w-20 items-center justify-center p-2 text-center md:h-24 md:w-24 ${p.kind === "text" ? "border border-line bg-paper" : "bg-[#cfcbc3]"}`}
              >
                <span className="text-[8px] uppercase leading-tight tracking-wider">{p.kind === "text" ? p.text : p.caption}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
