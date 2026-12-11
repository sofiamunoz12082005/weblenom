import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Closing from "@/components/home/Closing";
import { sectors } from "@/content/site";
import { getAlbums } from "@/lib/drive";

export const metadata: Metadata = { title: "Our brands — LENOM" };

// Cada marca = una subcarpeta en Drive › Brands › Aprobadas. Su descripción = descripción de la carpeta.
export default async function Brands() {
  const brands = await getAlbums("brands");
  return (
    <main>
      <PageHeader eyebrow="Our brands" title={"Marcas\n& campañas"} lead="Trabajamos con marcas de moda, belleza, joyería, diseño, cultura y entretenimiento." />
      <section className="border-t border-line px-5 py-20 md:px-10">
        <h2 className="label mb-10">Sectores</h2>
        <ul className="grid gap-x-6 md:grid-cols-2">
          {sectors.map((s) => (
            <li key={s.name} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
              <span className="font-serif text-4xl md:text-5xl">{s.name}</span>
              <span className="label text-right text-mute">{s.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="px-5 pb-32 md:px-10">
        <h2 className="label mb-10">Portafolio</h2>
        {brands.length ? (
          <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {brands.map((b) => (
              <li key={b.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-bone" data-cursor="Ver">
                  {b.items[0]?.kind === "image" && (
                    <Image src={b.items[0].src} alt={b.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  )}
                  {b.description && (
                    <p className="absolute inset-0 flex items-end bg-ink/80 p-8 text-lg text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{b.description}</p>
                  )}
                </div>
                <h3 className="mt-4 font-serif text-4xl">{b.name}</h3>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-xl text-mute">El portafolio se cargará desde Google Drive (Brands › Aprobadas) en cuanto LENOM confirme qué marcas se pueden mostrar.</p>
        )}
      </section>
      <Closing />
    </main>
  );
}
