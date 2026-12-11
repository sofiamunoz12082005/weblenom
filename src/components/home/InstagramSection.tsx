import InstagramEmbeds from "../InstagramEmbeds";
import { igAccounts } from "@/content/site";
import { pinnedUrls } from "@/lib/instagram";

// Instagram justo después del hero: los posts reales en grande.
export default function InstagramSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <h2 className="font-serif text-6xl leading-none md:text-8xl">
          En <em>Instagram</em>
        </h2>
        <ul className="flex flex-wrap gap-2">
          {igAccounts.map((a) => (
            <li key={a.handle}>
              <a href={a.href} target="_blank" rel="noreferrer" className="label link-line">@{a.handle}</a>
            </li>
          ))}
        </ul>
      </div>
      <InstagramEmbeds urls={pinnedUrls()} />
    </section>
  );
}
