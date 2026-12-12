"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Cabecera de página: título gigante que sube línea a línea.
export default function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.from(".ph-line", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.08, delay: 0.1 });
    gsap.from(".ph-fade", { opacity: 0, y: 20, duration: 1, delay: 0.5 });
  }, { scope: root });
  return (
    <header ref={root} className="px-5 pb-16 pt-40 md:px-10 md:pb-24 md:pt-48">
      <p className="ph-fade label mb-6 flex items-center gap-2 text-mute"><span className="dot" aria-hidden /> {eyebrow}</p>
      <h1 className="font-serif text-[17vw] leading-[0.95] md:text-[10vw]">
        {title.split("\n").map((l) => (
          <span key={l} className="block overflow-hidden pb-[0.2em] -mb-[0.2em]"><span className="ph-line block">{l}</span></span>
        ))}
      </h1>
      {lead && <p className="ph-fade mt-10 max-w-2xl text-lg md:text-xl">{lead}</p>}
    </header>
  );
}
