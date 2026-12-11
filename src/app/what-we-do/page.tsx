import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import Closing from "@/components/home/Closing";
import { serviceDetails } from "@/content/site";

export const metadata: Metadata = { title: "What we do — LENOM" };

export default function WhatWeDo() {
  return (
    <main>
      <PageHeader eyebrow="What we do" title={"Servicios\nintegrales"} lead="Seis áreas que trabajan juntas para construir marcas." />
      <ol className="border-t border-line">
        {serviceDetails.map((s, i) => (
          <li key={s.name} className="grid grid-cols-12 items-center gap-4 border-b border-line px-5 py-10 md:gap-6 md:px-10 md:py-14">
            <span className="label col-span-2 text-mute md:col-span-1">0{i + 1}</span>
            <h2 className="col-span-10 font-serif text-5xl leading-none md:col-span-6 md:text-7xl">{s.name}</h2>
            <p className="col-span-12 text-lg md:col-span-3">{s.text}</p>
            <Media tone={i % 2 ? "mid" : "dark"} className="col-span-12 h-48 md:col-span-2 md:h-32" label="Foto" />
          </li>
        ))}
      </ol>
      <Closing />
    </main>
  );
}
