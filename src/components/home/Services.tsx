import Link from "next/link";
import { serviceDetails } from "@/content/site";
import Reveal from "../Reveal";
import Media from "../Media";

// Escena 3: los servicios en tipografía grande. Al pasar por encima se abre una foto (escritorio).
export default function Services() {
  return (
    <section className="border-t border-line px-5 py-24 md:px-10">
      <div className="mb-12 flex items-baseline justify-between">
        <h2 className="label">What we do</h2>
        <Link href="/what-we-do" className="label link-line">Ver servicios <span className="arrow">→</span></Link>
      </div>
      <Reveal as="ul">
        {serviceDetails.map((s, i) => (
          <li key={s.name} className="border-b border-line">
            <Link href="/what-we-do" className="group grid grid-cols-12 items-center gap-4 py-5 md:py-6">
              <span className="label col-span-2 text-mute md:col-span-1">0{i + 1}</span>
              <span className="rv-mask col-span-10 md:col-span-7">
                <span className="rv block font-serif text-[11vw] leading-[0.95] transition-transform duration-500 group-hover:translate-x-3 md:text-[5.5vw]" style={{ transitionDelay: `${i * 70}ms` }}>
                  {s.name}
                </span>
              </span>
              <span className="col-span-10 col-start-3 text-sm text-mute md:col-span-3 md:col-start-auto md:text-base">{s.text}</span>
              <span className="hidden md:col-span-1 md:block">
                <Media seed={i} label="" className="h-0 w-full transition-all duration-500 group-hover:h-20" />
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
