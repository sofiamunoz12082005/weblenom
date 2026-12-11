import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MediaGrid from "@/components/MediaGrid";
import Closing from "@/components/home/Closing";
import { getMedia } from "@/lib/drive";

export const metadata: Metadata = { title: "Monte y Monte — LENOM" };

export default async function MonteYMonte() {
  const items = await getMedia("monte-y-monte");
  return (
    <main>
      <PageHeader eyebrow="Monte y Monte" title={"Monte\ny Monte"} lead="Producción e instalación de eventos. El backstage de cada montaje, de principio a fin." />
      <MediaGrid items={items} emptyLabel="Montajes — se cargan desde Drive cada mes" />
      <div className="h-32" />
      <Closing />
    </main>
  );
}
