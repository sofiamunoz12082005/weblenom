"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { usePrefs } from "./Prefs";

declare global {
  interface Window { instgrm?: { Embeds: { process: () => void } } }
}

const EVERY = 4000; // ms entre pasos

// Carrusel de posts reales (embed oficial). Avanza solo, se para al tocarlo y se puede deslizar.
export default function InstagramEmbeds({ urls }: { urls: string[] }) {
  const { t, consent, setConsent } = usePrefs();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(1);
  const startX = useRef<number | null>(null);
  const max = Math.max(0, urls.length - perView);

  useEffect(() => { if (consent === "all") window.instgrm?.Embeds.process(); }, [urls, consent]);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1280 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n >= max ? 0 : n + 1)), EVERY);
    return () => clearInterval(t);
  }, [paused, max]);

  const go = (d: number) => setI((n) => Math.min(max, Math.max(0, n + d)));

  if (consent !== "all") {
    return (
      <div className="px-5 md:px-10">
        <div className="flex flex-col items-start gap-5 border border-line p-8 md:p-12">
          <p className="max-w-md text-lg">{t("igBlocked")}</p>
          <div className="flex flex-wrap gap-6">
            <button onClick={() => setConsent("all")} data-magnetic className="label rounded-full bg-ink px-6 py-3 text-white">{t("cookieEnable")}</button>
            {urls[0] && <a href={urls[0]} target="_blank" rel="noreferrer" className="label link-line">{t("igOpen")}</a>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative"
      // Con ratón se para mientras está encima; en el móvil sigue avanzando solo
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setPaused(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setPaused(false); }}
      onPointerDown={(e) => { startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current !== null && Math.abs(e.clientX - startX.current) > 40) go(e.clientX < startX.current ? 1 : -1);
        startX.current = null;
      }}
    >
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => window.instgrm?.Embeds.process()} />
      <div className="overflow-hidden px-5 md:px-10">
        <div
          className="flex items-start transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ transform: `translateX(calc(-${i} * (100% / ${perView})))` }}
        >
          {urls.map((u) => (
            <div key={u} className="shrink-0 pr-4 md:pr-6" style={{ width: `${100 / perView}%` }}>
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={u}
                data-instgrm-version="14"
                style={{ margin: 0, width: "100%", minWidth: 0, maxWidth: "100%", border: "1px solid #e4e3de", borderRadius: 0, boxShadow: "none", background: "#fff" }}
              >
                <a href={u} target="_blank" rel="noreferrer" className="label flex aspect-[4/5] items-center justify-center text-mute">{t("igOpen")}</a>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center gap-4 px-5 md:px-10">
        <button onClick={() => go(-1)} aria-label="Anterior" data-magnetic className="label h-11 w-11 rounded-full border border-line hover:border-ink">←</button>
        <button onClick={() => go(1)} aria-label="Siguiente" data-magnetic className="label h-11 w-11 rounded-full border border-line hover:border-ink">→</button>
        <div className="ml-2 flex gap-1.5">
          {Array.from({ length: max + 1 }, (_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Ir al ${k + 1}`} className={`h-1 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-ink" : "w-3 bg-line"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
