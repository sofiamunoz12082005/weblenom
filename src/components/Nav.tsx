"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import Logo from "./Logo";
import { email, nav, socials } from "@/content/site";
import { usePrefs } from "./Prefs";
import type { Key } from "@/content/i18n";

// Cabecera siempre visible. Al bajar, los enlaces se recogen en un botón redondo "Menú"
// que abre un menú a pantalla completa. En móvil el botón está siempre.
export default function Nav() {
  const [compact, setCompact] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t, lang, setLang } = usePrefs();
  const label = (href: string) => t(`nav.${href}` as Key);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 160);
      setOverHero(window.scrollY < window.innerHeight * 0.85 - 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!panel.current) return;
    if (open) {
      gsap.set(panel.current, { display: "flex" });
      gsap.fromTo(panel.current, { clipPath: "circle(0% at 95% 4%)" }, { clipPath: "circle(150% at 95% 4%)", duration: 0.9, ease: "power3.inOut" });
      gsap.fromTo(".menu-item", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, delay: 0.25, ease: "power4.out" });
    } else {
      gsap.to(panel.current, { clipPath: "circle(0% at 95% 4%)", duration: 0.6, ease: "power3.inOut", onComplete: () => { gsap.set(panel.current, { display: "none" }); } });
    }
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const light = pathname === "/" && overHero && !open;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 ${light ? "text-white" : "text-ink"}`}>
        <div className="flex items-center justify-between px-5 py-5 md:px-10">
          <Logo className={open ? "text-white" : ""} />
          <nav aria-label="Principal" className={`hidden items-center gap-8 transition-all duration-500 lg:flex ${compact || open ? "pointer-events-none -translate-y-2 opacity-0" : ""}`}>
            {nav.map((l) => (
              <Link key={l.href} href={l.href} data-magnetic className="label link-line">{label(l.href)}</Link>
            ))}
            <Link href="/contact" data-magnetic className="label link-line">{t("nav./contact")}</Link>
          </nav>
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            data-magnetic
            className={`label fixed right-5 top-3.5 flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500 md:right-8 ${
              open ? "bg-white text-ink" : "bg-ink text-white"
            } ${compact || open ? "scale-100 opacity-100" : "lg:pointer-events-none lg:scale-0 lg:opacity-0"}`}
          >
            {open ? t("close") : t("menu")}
          </button>
        </div>
      </header>

      <div ref={panel} className="fixed inset-0 z-[55] hidden flex-col justify-between bg-ink px-5 pb-10 pt-32 text-white md:px-10" role="dialog" aria-modal aria-label={t("menu")}>
        <nav>
          <ul>
            {[{ href: "/" }, ...nav, { href: "/contact" }].map((l, i) => (
              <li key={l.href} className="overflow-hidden">
                <Link href={l.href} onClick={() => setOpen(false)} className="menu-item group flex items-baseline gap-4 font-serif text-[13vw] leading-[1.25] md:text-[6.5vw]">
                  <span className="label text-white/40">0{i + 1}</span>
                  <span className="transition-all duration-500 group-hover:translate-x-4 group-hover:italic">{label(l.href)}</span>
                  {pathname === l.href && <span className="dot !h-3 !w-3 self-center" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="label flex flex-wrap gap-x-8 gap-y-3 text-white/60">
          <a href={`mailto:${email}`} className="link-line text-white">{email}</a>
          {socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="link-line">{s.label}</a>
          ))}
          <span className="flex gap-2">
            {(["es", "en"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? "text-white underline underline-offset-4" : "hover:text-white"}>{l.toUpperCase()}</button>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
