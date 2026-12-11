"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { intro, tagline } from "@/content/site";
import type { InstagramPost } from "@/lib/instagram";
import InstagramStrip from "./InstagramStrip";

const video = process.env.NEXT_PUBLIC_HERO_VIDEO; // vídeo real de LENOM cuando exista

// Escena 1: vídeo grande + frase + 2 botones. Instagram visible desde el primer segundo.
// Al bajar, el vídeo se recoge en un marco y deja ver el blanco.
export default function Hero({ posts, isDemo }: { posts: InstagramPost[]; isDemo: boolean }) {
  const root = useRef<HTMLElement>(null);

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
    <section ref={root} className="relative flex h-[100svh] flex-col">
      <div className="hero-frame relative flex-1 overflow-hidden bg-[#161615]" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        {video ? (
          <video className="absolute inset-0 h-full w-full object-cover" src={video} autoPlay muted loop playsInline />
        ) : (
          <span className="label absolute right-5 top-24 text-white/40 md:right-10">Vídeo de eventos LENOM — pendiente</span>
        )}
        <div className="hero-copy absolute inset-x-0 bottom-0 p-5 pb-8 text-white md:p-10">
          <h1 className="font-serif text-[13vw] leading-[0.9] md:text-[7.5vw]">
            {tagline[0]}<br /><em>{tagline[1]}</em>
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-sm text-sm text-white/80">{intro}</p>
            <div className="flex gap-3">
              <Link href="/contact" className="label rounded-full bg-white px-6 py-3.5 text-ink transition hover:bg-lenom">Get in touch</Link>
              <Link href="/what-we-do" className="label rounded-full border border-white/60 px-6 py-3.5 hover:bg-white hover:text-ink">What we do</Link>
            </div>
          </div>
        </div>
      </div>
      <InstagramStrip posts={posts} isDemo={isDemo} />
    </section>
  );
}
