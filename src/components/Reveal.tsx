"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Envuelve contenido que aparece al entrar en pantalla.
// Solo se oculta cuando el navegador puede detectar la entrada; si no, se muestra siempre.
export default function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "ul" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    el.classList.add("js-reveal");
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    const fallback = setTimeout(() => el.classList.add("is-in"), 4000); // por si acaso
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Tag ref={ref as any} className={className}>{children}</Tag>;
}
