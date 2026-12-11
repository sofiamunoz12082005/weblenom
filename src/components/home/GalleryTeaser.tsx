import Link from "next/link";
import Media from "../Media";
import Reveal from "../Reveal";

// Escena 5: mosaico editorial. Cada imagen se abre desde abajo al entrar en pantalla.
export default function GalleryTeaser() {
  const tiles = [
    { c: "col-span-12 h-[60vh] md:col-span-7", label: "Evento — material pendiente", seed: 0 },
    { c: "col-span-6 h-[36vh] md:col-span-3 md:col-start-10 md:mt-40", label: "Detalle", seed: 1 },
    { c: "col-span-6 h-[44vh] md:col-span-4 md:col-start-2 md:-mt-10", label: "Mesa", seed: 3 },
    { c: "col-span-12 h-[50vh] md:col-span-5 md:col-start-7 md:mt-24", label: "Instalación", seed: 2 },
  ];
  return (
    <section className="px-5 py-32 md:px-10">
      <div className="mb-16 flex items-baseline justify-between">
        <h2 className="font-serif text-6xl md:text-8xl">Gallery</h2>
        <Link href="/gallery" className="label link-line">Ver galería <span className="arrow">→</span></Link>
      </div>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {tiles.map((t) => (
          <Reveal key={t.seed} className={t.c}>
            <Link href="/gallery" data-cursor="Ver" className="rv-clip drift block h-full" style={{ animationDelay: `-${t.seed * 3}s` }}>
              <Media seed={t.seed} label={t.label} className="h-full w-full" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
