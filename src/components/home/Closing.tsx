import Link from "next/link";
import { email, offices, socials } from "@/content/site";

// Escena 6: cierre con "Get in touch" gigante y footer.
export default function Closing() {
  return (
    <footer className="border-t border-line px-5 pt-24 md:px-10">
      <p className="label mb-6 text-mute">¿Hablamos?</p>
      <Link href="/contact" data-cursor="Escribir" className="group flex items-center gap-4 font-serif text-[18vw] leading-[0.85] md:text-[12vw]">
        Get in <em>touch</em>
        <span className="dot !h-[0.12em] !w-[0.12em] scale-0 transition-transform duration-500 group-hover:scale-100" aria-hidden />
      </Link>
      <div className="mt-24 grid gap-10 border-t border-line py-10 md:grid-cols-4">
        <div>
          <p className="label text-mute">Oficinas</p>
          {offices.map((o) => <p key={o} className="mt-2">{o}</p>)}
        </div>
        <div>
          <p className="label text-mute">Contacto</p>
          <a href={`mailto:${email}`} className="mt-2 block hover:underline">{email}</a>
        </div>
        <div className="md:col-span-2">
          <p className="label text-mute">Redes</p>
          {socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="mt-2 block hover:underline">{s.label}</a>
          ))}
        </div>
      </div>
      <p className="label pb-8 text-mute">© LENOM Posh Branding · Prototipo no oficial</p>
    </footer>
  );
}
