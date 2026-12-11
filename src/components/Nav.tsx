"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { nav } from "@/content/site";

// Barra mínima: se oculta al bajar y vuelve al subir.
export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const pathname = usePathname();
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 120 && y > last.current);
      setOverHero(y < window.innerHeight - 160);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,color] ${pathname === "/" && overHero && !open ? "text-white" : "text-ink"} ${open ? "bg-paper" : ""} transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className="flex items-center justify-between px-5 py-5 md:px-10">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="label hover:opacity-60">{l.es}</Link>
          ))}
          <Link href="/contact" className="label border-b border-current pb-0.5">Get in touch</Link>
          <span className="label opacity-60">ES / EN</span>
        </nav>
        <button className="label md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 px-5 pb-8 md:hidden" aria-label="Móvil">
          {[...nav, { href: "/contact", es: "Get in touch" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-4xl">{l.es}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
