"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { manifesto } from "@/content/site";

// Escena 2: el texto se "escribe" palabra a palabra al hacer scroll (de gris a negro).
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".m-word",
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 60%", scrub: true } },
      );
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-5 py-32 md:px-10 md:py-48">
      <p className="label mb-10 flex items-center gap-2"><span className="dot" aria-hidden /> #WeAreAllLenom</p>
      <p className="max-w-6xl font-serif text-4xl leading-[1.08] md:text-7xl">
        {manifesto.split(" ").map((w, i) => (
          <span key={i} className="m-word">{w} </span>
        ))}
      </p>
      <div className="label mt-16 grid max-w-xl grid-cols-3 gap-6 text-mute">
        <span>Desde 2007</span><span>CDMX</span><span>Madrid</span>
      </div>
    </section>
  );
}
