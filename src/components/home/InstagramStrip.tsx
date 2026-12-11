"use client";
import { useEffect, useState } from "react";
import type { InstagramPost } from "@/lib/instagram-types";

const PER_VIEW = 3; // posts visibles a la vez (1 en móvil)
const EVERY = 4500; // ms entre pasos

// Cinta de Instagram: avanza de uno en uno, despacio. Se pausa al pasar el ratón.
export default function InstagramStrip({ posts, isDemo }: { posts: InstagramPost[]; isDemo: boolean }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animate, setAnimate] = useState(true);
  const loop = [...posts, ...posts.slice(0, PER_VIEW)];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => n + 1), EVERY);
    return () => clearInterval(t);
  }, [paused]);

  // Al llegar al final, salta sin animación al principio (bucle invisible).
  useEffect(() => {
    if (i < posts.length) return;
    const t = setTimeout(() => { setAnimate(false); setI(0); }, 1000);
    return () => clearTimeout(t);
  }, [i, posts.length]);
  useEffect(() => {
    if (animate) return;
    const r = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(r);
  }, [animate]);

  return (
    <div className="flex items-center gap-5 border-t border-line bg-paper py-3 pl-5 pr-5 md:gap-8 md:pl-10 md:pr-10">
      <div className="hidden shrink-0 md:block">
        <span className="label block">Instagram</span>
        <span className="label block text-mute">{isDemo ? "Demo" : "Últimos posts"}</span>
      </div>
      <div className="flex-1 overflow-hidden [--step:100%] md:[--step:calc(100%/3)]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <ul
          className={`flex ${animate ? "transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]" : ""}`}
          style={{ transform: `translateX(calc(-${i} * var(--step)))` }}
        >
          {loop.map((p, k) => (
            <li key={`${p.id}-${k}`} className="w-[var(--step)] shrink-0 pr-3">
              <a href={p.permalink} target="_blank" rel="noreferrer" data-cursor="Ver" className="group flex items-center gap-3">
                <span className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden p-1.5 text-center md:h-20 md:w-20 ${p.kind === "text" ? "border border-line" : "bg-[#cfcbc3]"}`}>
                  {p.kind === "text" && <span className="text-[7px] uppercase leading-tight tracking-wider">{p.text}</span>}
                  {p.kind === "embed" && (
                    // Embed oficial recortado: solo se ve la imagen del post (sin cabecera)
                    <iframe
                      src={`${p.permalink}embed/`}
                      title="Post de Instagram"
                      loading="lazy"
                      tabIndex={-1}
                      className="pointer-events-none absolute left-0 top-0 h-[600px] w-[400px] origin-top-left scale-[0.2] border-0 md:scale-[0.25]"
                      style={{ marginTop: "-14px" }}
                    />
                  )}
                  {p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="label block group-hover:underline">{p.account ? `@${p.account}` : "Instagram"}</span>
                  <span className="label block truncate text-mute">{p.kind === "text" ? p.text : p.caption ?? "Ver post"}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
