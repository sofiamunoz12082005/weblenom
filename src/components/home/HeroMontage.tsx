"use client";
import Image from "next/image";
import { useRef } from "react";
import type React from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { heroSlides } from "@/content/hero";

const HOLD = 2.2; // segundos por foto
// Mientras no hay fotos: tonos de los eventos de @lenom.es (velas, rojos, noche)
const tones = ["#6b1d1a", "#2f3a4a", "#8a3b1e", "#3a2419", "#14161c", "#b3261e"];

// "Vídeo" hecho con fotos: cada foto entra con una cortina y un zoom lento (efecto Ken Burns).
// Pesa mucho menos que un vídeo y se actualiza solo cambiando las fotos.
export default function HeroMontage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>(".slide");
      gsap.set(slides, { zIndex: (i) => slides.length - i });
      const tl = gsap.timeline({ repeat: -1 });
      slides.forEach((el, i) => {
        const inner = el.querySelector(".slide-inner");
        tl.set(el, { zIndex: 10, clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 1 }, i * HOLD)
          .to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut" }, i * HOLD)
          .fromTo(inner, { scale: 1.15 }, { scale: 1, duration: HOLD + 1, ease: "none" }, i * HOLD)
          .set(el, { zIndex: 1 }, (i + 1) * HOLD + 0.9);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="absolute inset-0 isolate" aria-hidden>
      {heroSlides.map((s, i) => (
        <div key={i} className="slide absolute inset-0 overflow-hidden">
          <div
          className={`slide-inner absolute inset-0 ${s.src ? "" : "ph"}`}
          style={
            {
              background: s.src ? tones[i % tones.length] : undefined,
              "--c1": tones[i % tones.length], "--c2": tones[(i + 1) % tones.length],
              "--c3": tones[(i + 2) % tones.length], "--c4": tones[(i + 3) % tones.length],
              animationDelay: `-${(i % 4) * 5}s`,
            } as React.CSSProperties
          }
        >
            {s.src ? (
              <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            ) : (
              <>
              <span className="ph-light" aria-hidden />
              <span className="label absolute left-[8%] top-[18%] text-white/50">Foto {i + 1} de eventos LENOM — pendiente</span>
              </>
            )}
          </div>
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
    </div>
  );
}
