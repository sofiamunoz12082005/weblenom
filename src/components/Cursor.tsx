"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// Cursor: punto negro que crece sobre elementos con data-cursor="Texto".
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const el = ref.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const label = t?.dataset.cursor ?? "";
      setText(label);
      gsap.to(el, { width: label ? 88 : 10, height: label ? 88 : 10, duration: 0.3 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-ui pointer-events-none fixed left-0 top-0 z-[60] flex h-[10px] w-[10px] items-center justify-center rounded-full bg-ink text-white"
    >
      <span className="label text-[10px]">{text}</span>
    </div>
  );
}
