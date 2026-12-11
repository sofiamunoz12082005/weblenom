import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Image from "next/image";
import { officePhotos } from "@/content/hero";
import Closing from "@/components/home/Closing";
import InstagramEmbeds from "@/components/InstagramEmbeds";
import { about, igAccounts } from "@/content/site";
import { pinnedUrls } from "@/lib/instagram";

export const metadata: Metadata = { title: "About us — LENOM" };

export default function About() {
  return (
    <main>
      <PageHeader eyebrow="About us" title={"Leemos\nla cultura"} lead={about.lead} />
      <section className="grid grid-cols-12 gap-4 px-5 md:gap-6 md:px-10">
        <div className="col-span-12 overflow-hidden md:col-span-8">
          <ul className="flex h-[70vh] w-max gap-4 [animation:marquee_40s_linear_infinite_reverse] md:gap-6">
            {[...officePhotos, ...officePhotos].map((p, i) => (
              <li key={i} aria-hidden={i >= officePhotos.length} className="relative h-full w-[52vh] shrink-0 overflow-hidden">
                <Image src={p.src} alt={p.alt} fill sizes="40vw" className="object-cover" priority={i === 0} />
              </li>
            ))}
          </ul>
          <p className="label mt-3 text-mute">Oficina · Ciudad de México</p>
        </div>
        <div className="col-span-12 flex flex-col justify-end md:col-span-4">
          <p className="text-lg leading-relaxed">{about.body}</p>
          <dl className="label mt-10 grid grid-cols-2 gap-6 text-mute">
            <div><dt>Desde</dt><dd className="mt-1 font-serif text-4xl normal-case tracking-normal text-ink">2007</dd></div>
            <div><dt>Oficinas</dt><dd className="mt-1 font-serif text-4xl normal-case tracking-normal text-ink">CDMX · Madrid</dd></div>
          </dl>
        </div>
      </section>

      <section className="py-32">
        <div className="mb-12 px-5 md:px-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-serif text-6xl md:text-8xl">Instagram</h2>
          <ul className="flex flex-wrap gap-2">
            {igAccounts.map((a) => (
              <li key={a.handle}>
                <a href={a.href} target="_blank" rel="noreferrer" className="label block rounded-full border border-line px-4 py-2 hover:border-ink">
                  @{a.handle} <span className="text-mute">· {a.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <InstagramEmbeds urls={pinnedUrls()} />
      </section>
      <Closing />
    </main>
  );
}
