import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MediaGrid from "@/components/MediaGrid";
import Closing from "@/components/home/Closing";
import { getMedia } from "@/lib/drive";

export const metadata: Metadata = { title: "Gallery — LENOM" };

export default async function Gallery() {
  const items = await getMedia("gallery");
  return (
    <main>
      <PageHeader eyebrow="Gallery" title="Gallery" lead="Eventos, fotografía y vídeo. Organizado por colecciones." />
      <MediaGrid items={items} emptyLabel="Eventos — se cargan desde Drive" />
      <div className="h-32" />
      <Closing />
    </main>
  );
}
