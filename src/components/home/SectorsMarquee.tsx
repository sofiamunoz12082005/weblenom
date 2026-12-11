import { sectors } from "@/content/site";

// Cinta tipográfica con los sectores: da ritmo entre secciones.
export default function SectorsMarquee() {
  const words = [...sectors, ...sectors];
  return (
    <div className="overflow-hidden border-y border-line py-6" aria-label="Sectores">
      <ul className="flex w-max items-center gap-10 [animation:marquee_45s_linear_infinite]">
        {words.map((s, i) => (
          <li key={i} aria-hidden={i >= sectors.length} className="flex items-center gap-10 font-serif text-5xl italic md:text-7xl">
            {s.name}
            <span className="dot !h-2.5 !w-2.5 not-italic" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  );
}
