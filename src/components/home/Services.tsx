"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { services } from "@/content/site";
import Media from "../Media";

// Escena 3: los servicios como tipografía gigante. Al pasar el cursor, una imagen flota y le sigue.
export default function Services() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".svc", {
        yPercent: 100,
        stagger: 0.06,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.set(float.current, { xPercent: -50, yPercent: -50, scale: 0 });
    },
    { scope: root },
  );

  function move(e: React.PointerEvent) {
    const r = root.current!.getBoundingClientRect();
    gsap.to(float.current, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.6, ease: "power3" });
  }
  function show(on: boolean) {
    gsap.to(float.current, { scale: on ? 1 : 0, duration: 0.4 });
  }

  return (
    <section ref={root} onPointerMove={move} className="relative border-t border-line px-5 py-24 md:px-10">
      <div className="mb-12 flex items-baseline justify-between">
        <h2 className="label">What we do</h2>
        <Link href="/what-we-do" className="label border-b border-current">Ver servicios</Link>
      </div>
      <ul>
        {services.map((s, i) => (
          <li key={s} className="overflow-hidden border-b border-line">
            <Link
              href="/what-we-do"
              onPointerEnter={() => show(true)}
              onPointerLeave={() => show(false)}
              className="svc group flex items-baseline gap-6 py-3 md:py-4"
            >
              <span className="label w-8 text-mute">0{i + 1}</span>
              <span className="font-serif text-5xl leading-none transition-transform duration-500 group-hover:translate-x-4 md:text-[7vw]">{s}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={float} className="pointer-events-none absolute left-0 top-0 hidden h-72 w-56 md:block" aria-hidden>
        <Media seed={2} label="Foto del servicio" className="h-full w-full" />
      </div>
    </section>
  );
}
