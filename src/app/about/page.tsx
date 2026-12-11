import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import Closing from "@/components/home/Closing";
import InstagramGrid from "@/components/InstagramGrid";
import { about, igAccounts } from "@/content/site";
import { getInstagramFeed } from "@/lib/instagram";

export const metadata: Metadata = { title: "About us — LENOM" };

export default async function About() {
  const { posts, isDemo } = await getInstagramFeed();
  return (
    <main>
      <PageHeader eyebrow="About us" title={"Leemos\nla cultura"} lead={about.lead} />
      <section className="grid grid-cols-12 gap-4 px-5 md:gap-6 md:px-10">
        <Media tone="dark" className="col-span-12 h-[70vh] md:col-span-8" label="Equipo / oficina — material pendiente" />
        <div className="col-span-12 flex flex-col justify-end md:col-span-4">
          <p className="text-lg leading-relaxed">{about.body}</p>
          <dl className="label mt-10 grid grid-cols-2 gap-6 text-mute">
            <div><dt>Desde</dt><dd className="mt-1 font-serif text-4xl normal-case tracking-normal text-ink">2007</dd></div>
            <div><dt>Oficinas</dt><dd className="mt-1 font-serif text-4xl normal-case tracking-normal text-ink">CDMX · Madrid</dd></div>
          </dl>
        </div>
      </section>

      <section className="px-5 py-32 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
        <InstagramGrid posts={posts} isDemo={isDemo} />
      </section>
      <Closing />
    </main>
  );
}
