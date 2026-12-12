"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { intro, tagline } from "@/content/site";
import HeroMontage from "./HeroMontage";
import { usePrefs } from "../Prefs";

const video = process.env.NEXT_PUBLIC_HERO_VIDEO; // vídeo real de LENOM cuando exista

// Escena 1: vídeo grande + frase + 2 botones. Instagram visible desde el primer segundo.
// Al bajar, el vídeo se recoge en un marco y deja ver el blanco.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = usePrefs();

  useGSAP(
    () => {
      gsap.to(".hero-frame", {
        clipPath: "inset(6% 5% 6% 5%)",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-copy", {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex h-[92svh] flex-col">
      <div className="hero-frame relative flex-1 overflow-hidden bg-[#161615]" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        {video ? (
          <video className="absolute inset-0 h-full w-full object-cover" src={video} autoPlay muted loop playsInline />
        ) : (
          <HeroMontage />
        )}
        <div className="hero-copy absolute inset-x-0 bottom-0 z-10 p-5 pb-8 text-white md:p-10">
          <h1 className="font-serif text-[13vw] leading-[1.02] md:text-[7.5vw]">
            {tagline[0]}<br /><em>{tagline[1]}</em>
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-sm text-sm text-white/80">{intro}</p>
            <div className="flex gap-8">
              <Link href="/gallery" className="label link-line">{t("viewGallery")} <span className="arrow">→</span></Link>
              <Link href="/contact" className="label link-line text-white/70">{t("contact")} <span className="arrow">→</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
