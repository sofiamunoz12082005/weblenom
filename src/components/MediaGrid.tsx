"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { MediaItem } from "@/lib/drive-types";
import Media from "./Media";

// Galería editorial con filtro por álbum y visor a pantalla completa.
export default function MediaGrid({ items, emptyLabel }: { items: MediaItem[]; emptyLabel: string }) {
  const albums = [...new Set(items.map((i) => i.album).filter(Boolean))] as string[];
  const [album, setAlbum] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = album ? items.filter((i) => i.album === album) : items;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((n) => (n! + 1) % shown.length);
      if (e.key === "ArrowLeft") setOpen((n) => (n! - 1 + shown.length) % shown.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, shown.length]);

  if (!items.length) {
    return (
      <div className="grid grid-cols-12 gap-4 px-5 md:gap-6 md:px-10">
        <Media tone="dark" className="col-span-12 h-[60vh] md:col-span-7" label={emptyLabel} />
        <Media tone="mid" className="col-span-6 h-[40vh] md:col-span-5" />
        <Media tone="light" className="col-span-6 h-[40vh] md:col-span-4 md:col-start-2" />
        <Media tone="mid" className="col-span-12 h-[50vh] md:col-span-6" />
      </div>
    );
  }

  return (
    <div className="px-5 md:px-10">
      {albums.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {[null, ...albums].map((a) => (
            <button
              key={a ?? "all"}
              onClick={() => setAlbum(a)}
              className={`label rounded-full border px-4 py-2 ${album === a ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
            >
              {a ?? "Todo"}
            </button>
          ))}
        </div>
      )}
      <ul className="columns-2 gap-4 md:columns-3 md:gap-6">
        {shown.map((m, i) => (
          <li key={m.id} className="mb-4 break-inside-avoid md:mb-6">
            <button onClick={() => setOpen(i)} data-cursor={m.kind === "video" ? "Play" : "Ver"} className="group block w-full overflow-hidden bg-bone">
              {m.kind === "video" ? (
                <video src={m.src} muted loop playsInline preload="metadata" className="w-full" onMouseEnter={(e) => e.currentTarget.play()} onMouseLeave={(e) => e.currentTarget.pause()} />
              ) : (
                <Image
                  src={m.src}
                  alt={m.name}
                  width={m.width ?? 1200}
                  height={m.height ?? 1500}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && shown[open] && (
        <div role="dialog" aria-modal className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4" onClick={() => setOpen(null)}>
          {shown[open].kind === "video" ? (
            <video src={shown[open].src} controls autoPlay className="max-h-full max-w-full" onClick={(e) => e.stopPropagation()} />
          ) : (
            <Image src={shown[open].src} alt={shown[open].name} width={shown[open].width ?? 2000} height={shown[open].height ?? 2500} sizes="100vw" className="max-h-full w-auto object-contain" />
          )}
          <button className="label absolute right-5 top-5 text-white" onClick={() => setOpen(null)}>Cerrar</button>
          <p className="label absolute bottom-5 left-5 text-white/60">{shown[open].album ?? ""} · {open + 1}/{shown.length}</p>
        </div>
      )}
    </div>
  );
}
