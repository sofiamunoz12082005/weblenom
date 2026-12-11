import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { email, offices, socials } from "@/content/site";

export const metadata: Metadata = { title: "Get in touch — LENOM" };

export default function Contact() {
  return (
    <main>
      <PageHeader eyebrow="Get in touch" title={"Hablemos"} />
      <section className="grid gap-16 px-5 pb-32 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7"><ContactForm /></div>
        <aside className="space-y-10 md:col-span-4 md:col-start-9">
          <div>
            <p className="label text-mute">Email</p>
            <a href={`mailto:${email}`} className="mt-2 block font-serif text-3xl hover:italic">{email}</a>
          </div>
          <div>
            <p className="label text-mute">Oficinas</p>
            {offices.map((o) => <p key={o} className="mt-2 font-serif text-3xl">{o}</p>)}
          </div>
          <div>
            <p className="label text-mute">Redes</p>
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="mt-2 block hover:underline">{s.label}</a>
            ))}
          </div>
        </aside>
      </section>
      <p className="label border-t border-line px-5 py-8 text-mute md:px-10">© LENOM Posh Branding · Prototipo no oficial</p>
    </main>
  );
}
