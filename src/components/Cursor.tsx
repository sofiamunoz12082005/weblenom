"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// Cursor tipo botón: un círculo que sigue al ratón, crece sobre enlaces y fotos
// y muestra una palabra (data-cursor). Los elementos con data-magnetic se "pegan" al cursor.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const el = ref.current!;
    document.documentElement.classList.add("has-cursor");
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let magnet: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const magnetic = target.closest<HTMLElement>("[data-magnetic]");
      const link = target.closest<HTMLElement>("a, button");

      // Imán: el elemento se desplaza un poco hacia el cursor y el círculo se queda sobre él.
      if (magnet && magnet !== magnetic) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      magnet = magnetic;
      if (magnetic) {
        const r = magnetic.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        gsap.to(magnetic, { x: (e.clientX - cx) * 0.3, y: (e.clientY - cy) * 0.3, duration: 0.4 });
        x(cx + (e.clientX - cx) * 0.3);
        y(cy + (e.clientY - cy) * 0.3);
      } else {
        x(e.clientX);
        y(e.clientY);
      }

      const label = labelled?.dataset.cursor ?? "";
      setText(label);
      const size = label ? 96 : magnetic ? 64 : link ? 48 : 14;
      gsap.to(el, { width: size, height: size, duration: 0.35, ease: "power3" });
      el.classList.toggle("is-hover", Boolean(label || magnetic || link));
    };
    const down = () => gsap.to(el, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(el, { scale: 1, duration: 0.3 });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="cursor-ui cursor pointer-events-none fixed left-0 top-0 z-[90] flex h-[14px] w-[14px] items-center justify-center rounded-full">
      <span className="label text-[10px]">{text}</span>
    </div>
  );
}
