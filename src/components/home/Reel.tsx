"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Media from "../Media";

const frames = [
  { w: "w-[70vw] md:w-[38vw]", h: "h-[60vh]", tone: "dark" as const, label: "Evento" },
  { w: "w-[50vw] md:w-[22vw]", h: "h-[42vh]", tone: "mid" as const, label: "Marca" },
  { w: "w-[80vw] md:w-[44vw]", h: "h-[70vh]", tone: "dark" as const, label: "Montaje · Monte y Monte" },
  { w: "w-[50vw] md:w-[24vw]", h: "h-[50vh]", tone: "light" as const, label: "Backstage" },
  { w: "w-[70vw] md:w-[36vw]", h: "h-[58vh]", tone: "mid" as const, label: "Lanzamiento" },
];

// Escena 4: scroll horizontal fijado. Marcas y Monte y Monte pasan de lado con distintos tamaños.
export default function Reel() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const dist = () => track.current!.scrollWidth - window.innerWidth;
        gsap.to(track.current, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>(".reel-item").forEach((el, i) => {
          gsap.to(el, { yPercent: i % 2 ? 8 : -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-hidden bg-paper">
      <div ref={track} className="flex h-[100svh] w-max items-center gap-6 px-5 md:gap-10 md:px-10">
        <div className="w-[80vw] shrink-0 md:w-[30vw]">
          <h2 className="font-serif text-6xl leading-[0.95] md:text-8xl">Marcas<br /><em>&amp; eventos</em></h2>
          <p className="mt-6 max-w-xs text-sm text-mute">Lanzamientos, cenas, instalaciones y producción de principio a fin.</p>
        </div>
        {frames.map((f, i) => (
          <div key={i} className={`reel-item shrink-0 ${f.w}`} data-cursor="Ver">
            <Media tone={f.tone} label={`${f.label} — material pendiente`} className={`${f.h} w-full`} />
          </div>
        ))}
        <div className="flex w-[70vw] shrink-0 flex-col gap-4 md:w-[26vw]">
          <Link href="/brands" className="font-serif text-5xl hover:italic md:text-6xl">Our brands →</Link>
          <Link href="/monte-y-monte" className="font-serif text-5xl hover:italic md:text-6xl">Monte y Monte →</Link>
        </div>
      </div>
    </section>
  );
}
