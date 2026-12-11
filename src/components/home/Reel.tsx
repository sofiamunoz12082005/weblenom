import Link from "next/link";
import Image from "next/image";
import Media from "../Media";
import { officePhotos } from "@/content/hero";

type Frame = { w: string; h: string; label: string; seed: number; src?: string; alt?: string };
const frames: Frame[] = [
  { w: "w-[60vw] md:w-[26vw]", h: "h-[56vh]", label: "Oficina CDMX", seed: 9, ...officePhotos[0] },
  { w: "w-[70vw] md:w-[34vw]", h: "h-[52vh]", label: "Evento", seed: 0 },
  { w: "w-[48vw] md:w-[20vw]", h: "h-[38vh]", label: "Marca", seed: 1 },
  { w: "w-[78vw] md:w-[40vw]", h: "h-[58vh]", label: "Montaje · Monte y Monte", seed: 2 },
  { w: "w-[50vw] md:w-[22vw]", h: "h-[44vh]", label: "Backstage", seed: 3 },
  { w: "w-[56vw] md:w-[24vw]", h: "h-[50vh]", label: "Oficina CDMX", seed: 8, ...officePhotos[1] },
  { w: "w-[66vw] md:w-[30vw]", h: "h-[50vh]", label: "Lanzamiento", seed: 5 },
  { w: "w-[48vw] md:w-[20vw]", h: "h-[40vh]", label: "Cena", seed: 4 },
];

// Escena 4: marcas y eventos en una fila que se desliza sola (de izquierda a derecha).
export default function Reel() {
  const loop = [...frames, ...frames];
  return (
    <section className="py-24">
      <div className="mb-12 flex flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <h2 className="font-serif text-6xl leading-[0.95] md:text-8xl">Marcas <em>&amp; eventos</em></h2>
        <div className="flex gap-8">
          <Link href="/brands" className="label link-line" data-magnetic>Our brands <span className="arrow">→</span></Link>
          <Link href="/monte-y-monte" className="label link-line" data-magnetic>Monte y Monte <span className="arrow">→</span></Link>
        </div>
      </div>
      <div className="overflow-hidden">
        <ul className="flex w-max items-center gap-4 [animation:marquee_55s_linear_infinite_reverse] hover:[animation-play-state:paused] md:gap-6">
          {loop.map((f, i) => (
            <li key={i} aria-hidden={i >= frames.length} className={`shrink-0 ${f.w}`} data-cursor="Ver">
              {f.src ? (
                <div className={`relative ${f.h} w-full overflow-hidden`}>
                  <Image src={f.src} alt={f.alt ?? f.label} fill sizes="(min-width: 768px) 30vw, 70vw" className="object-cover" />
                  <span className="label absolute bottom-3 left-3 text-white">{f.label}</span>
                </div>
              ) : (
                <Media seed={f.seed} label={`${f.label} — material pendiente`} className={`${f.h} w-full`} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
