"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "./Prefs";

gsap.registerPlugin(ScrollTrigger);

const SPEED = 120; // px por segundo en modo automático
const PAUSE = 1400; // ms de parada al llegar a cada sección
const IDLE = 5000; // ms sin tocar nada para que vuelva a arrancar

// Scroll suave (Lenis) + "modo vídeo": la página se recorre sola, se para un momento en cada
// sección y se detiene en cuanto la persona toca, hace scroll o pulsa una tecla.
export default function SmoothScroll() {
  const pathname = usePathname();
  const { t } = usePrefs();
  const [auto, setAuto] = useState(true);
  const [running, setRunning] = useState(false);
  const autoRef = useRef(auto);
  useEffect(() => { autoRef.current = auto; }, [auto]);

  useEffect(() => {
    // Sin depender de "reducir movimiento" del móvil: el recorrido se apaga con el botón.
    const lenis = new Lenis({ lerp: 0.1 });
    let raf = 0;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      raf = 0;
    }
    const tick = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // --- Modo vídeo ---
    let active = false;
    let pausedUntil = 0;
    let idleTimer: ReturnType<typeof setTimeout>;
    let last = performance.now();
    const stops = () =>
      Array.from(document.querySelectorAll<HTMLElement>("main > section, main > div, main > footer"))
        .map((el) => el.getBoundingClientRect().top + window.scrollY)
        .filter((y) => y > 10);
    let nextStops: number[] = [];

    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (active && now > pausedUntil) {
        const y = window.scrollY;
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        if (y >= maxY - 2) {
          stop(); // final de la página
        } else {
          let target = y + (SPEED * dt) / 1000;
          if (nextStops.length && target >= nextStops[0]) {
            target = nextStops.shift()!;
            pausedUntil = now + PAUSE;
          }
          if (lenis) lenis.scrollTo(target, { immediate: true });
          else window.scrollTo(0, target);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const start = () => {
      if (!autoRef.current || document.documentElement.style.overflow === "hidden") return;
      nextStops = stops().filter((s) => s > window.scrollY + 5);
      active = true;
      setRunning(true);
    };
    const stop = () => { active = false; setRunning(false); };
    const interrupt = () => {
      if (active) stop();
      clearTimeout(idleTimer);
      idleTimer = setTimeout(start, IDLE);
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, interrupt, { passive: true }));
    idleTimer = setTimeout(start, 4500); // arranca tras la intro

    const onToggle = (e: Event) => {
      const on = (e as CustomEvent<boolean>).detail;
      if (on) start(); else { stop(); clearTimeout(idleTimer); }
    };
    window.addEventListener("lenom:auto", onToggle);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      events.forEach((e) => window.removeEventListener(e, interrupt));
      window.removeEventListener("lenom:auto", onToggle);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [pathname]);

  const toggle = () => {
    const next = !auto;
    setAuto(next);
    autoRef.current = next;
    window.dispatchEvent(new CustomEvent("lenom:auto", { detail: next }));
  };

  return (
    <button
      onClick={(e) => { e.stopPropagation(); toggle(); }}
      onPointerDown={(e) => e.stopPropagation()}
      data-magnetic
      aria-pressed={auto}
      className="label fixed bottom-5 left-5 z-[50] flex items-center gap-2 rounded-full bg-paper/90 px-4 py-2.5 text-ink shadow-[0_0_0_1px_#e4e3de] backdrop-blur md:bottom-8 md:left-8"
    >
      <span className={`h-2 w-2 rounded-full ${running ? "animate-pulse bg-lenom" : "bg-mute"}`} aria-hidden />
      {auto ? (running ? t("autoOn") : t("autoPaused")) : t("autoOff")}
    </button>
  );
}
