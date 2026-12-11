"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Media from "../Media";

// Escena 5: mosaico editorial. Cada imagen se abre desde una línea al entrar en pantalla.
export default function GalleryTeaser() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-5 py-32 md:px-10">
      <div className="mb-16 flex items-baseline justify-between">
        <h2 className="font-serif text-6xl md:text-8xl">Gallery</h2>
        <Link href="/gallery" className="label border-b border-current">Ver galería</Link>
      </div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <Media tone="dark" className="reveal col-span-12 h-[60vh] md:col-span-7" label="Evento — material pendiente" />
        <Media tone="mid" className="reveal col-span-6 h-[36vh] md:col-span-3 md:col-start-10 md:mt-40" />
        <Media tone="light" className="reveal col-span-6 h-[44vh] md:col-span-4 md:col-start-2 md:-mt-10" />
        <Media tone="mid" className="reveal col-span-12 h-[50vh] md:col-span-5 md:col-start-7 md:mt-24" />
      </div>
    </section>
  );
}
