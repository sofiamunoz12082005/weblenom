"use client";
import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window { instgrm?: { Embeds: { process: () => void } } }
}

// Posts reales con el embed oficial de Instagram (embed.js). Ajusta solo su altura.
export default function InstagramEmbeds({ urls }: { urls: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => { window.instgrm?.Embeds.process(); }, [urls]);

  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 380, behavior: "smooth" });

  return (
    <div className="relative">
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => window.instgrm?.Embeds.process()} />
      <div ref={track} data-lenis-prevent className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:gap-6 md:px-10">
        {urls.map((u) => (
          <div key={u} className="w-[86vw] shrink-0 snap-start sm:w-[380px]">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={u}
              data-instgrm-version="14"
              style={{ margin: 0, width: "100%", minWidth: 0, maxWidth: "100%", border: "1px solid #e4e3de", borderRadius: 0, boxShadow: "none", background: "#fff" }}
            >
              <a href={u} target="_blank" rel="noreferrer" className="label flex aspect-[4/5] items-center justify-center text-mute">Ver post en Instagram</a>
            </blockquote>
          </div>
        ))}
      </div>
      <div className="mt-6 hidden gap-2 px-10 md:flex">
        <button onClick={() => scroll(-1)} aria-label="Anterior" className="label h-11 w-11 rounded-full border border-line hover:border-ink">←</button>
        <button onClick={() => scroll(1)} aria-label="Siguiente" className="label h-11 w-11 rounded-full border border-line hover:border-ink">→</button>
      </div>
    </div>
  );
}
