"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { heroSlides } from "@/content/hero";

const HOLD = 2.6; // segundos por foto
const tones = ["#161615", "#2a2723", "#1d1c1a", "#33302b", "#121212", "#24221f"];

// "Vídeo" hecho con fotos: cada foto entra con una cortina y un zoom lento (efecto Ken Burns).
// Pesa mucho menos que un vídeo y se actualiza solo cambiando las fotos.
export default function HeroMontage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>(".slide");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(slides.slice(1), { autoAlpha: 0 });
        return;
      }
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
          <div className="slide-inner absolute inset-0" style={{ background: tones[i % tones.length] }}>
            {s.src ? (
              <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            ) : (
              <span className="label absolute left-[8%] top-[18%] text-white/40">Foto {i + 1} de eventos LENOM — pendiente</span>
            )}
          </div>
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
    </div>
  );
}
