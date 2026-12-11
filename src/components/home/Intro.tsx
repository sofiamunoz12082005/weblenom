"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { tagline } from "@/content/site";

// Escena 0: pantalla blanca, el punto amarillo late y aparece la frase. Luego la cortina sube.
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || sessionStorage.getItem("lenom-intro")) {
        gsap.set(root.current, { display: "none" });
        return;
      }
      sessionStorage.setItem("lenom-intro", "1");
      gsap.timeline()
        .from(".intro-dot", { scale: 0, duration: 0.6, ease: "back.out(2)" })
        .from(".intro-line", { yPercent: 110, duration: 0.8, stagger: 0.12, ease: "power4.out" }, "-=0.1")
        .to(root.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, "+=0.6")
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-8 bg-paper" aria-hidden>
      <span className="intro-dot dot !h-4 !w-4" />
      <p className="text-center font-serif text-4xl leading-[1.05] md:text-6xl">
        {tagline.map((l) => (
          <span key={l} className="block overflow-hidden"><span className="intro-line block">{l}</span></span>
        ))}
      </p>
    </div>
  );
}
