import Media from "./Media";

// Portafolio de demostración: dos filas de "campañas" que se mueven en sentidos opuestos.
// Cuando LENOM suba fotos a Drive (Brands › Aprobadas › <Marca>), se sustituyen por las reales.
const row = (offset: number) =>
  Array.from({ length: 6 }, (_, i) => ({ seed: i + offset, w: ["w-64", "w-96", "w-72", "w-80", "w-60", "w-[26rem]"][(i + offset) % 6] }));

function Row({ items, reverse }: { items: ReturnType<typeof row>; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <ul className={`flex w-max gap-4 md:gap-6 ${reverse ? "[animation:marquee_60s_linear_infinite_reverse]" : "[animation:marquee_50s_linear_infinite]"} hover:[animation-play-state:paused]`}>
        {loop.map((it, k) => (
          <li key={k} aria-hidden={k >= items.length} className={`group relative shrink-0 ${it.w}`} data-cursor="Ver">
            <Media seed={it.seed} label="Marca · campaña" className="h-[46vh] w-full md:h-[52vh]" />
            <p className="absolute inset-0 z-20 flex items-end bg-ink/75 p-6 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span>
                <span className="block font-serif text-3xl">Nombre de la marca</span>
                <span className="mt-2 block text-sm text-white/80">Aquí va una descripción corta de la campaña o el evento.</span>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BrandsReel() {
  return (
    <div className="space-y-4 md:space-y-6">
      <Row items={row(0)} />
      <Row items={row(3)} reverse />
      <p className="label px-5 pt-4 text-mute md:px-10">Demo · las fotos y marcas reales se cargan desde Google Drive</p>
    </div>
  );
}
