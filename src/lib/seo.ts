import { about, email, nav, offices, serviceDetails, sectors, socials, tagline } from "@/content/site";

// URL pública del sitio. En la web definitiva: SITE_URL=https://dominio-final
export const siteUrl = (process.env.SITE_URL || "https://weblenom.vercel.app").replace(/\/$/, "");

// Solo se indexa cuando LENOM lo apruebe (SITE_INDEXABLE=true en producción).
// Mientras sea prototipo, buscadores e IA no lo leen, para no competir con la web oficial.
export const indexable = process.env.SITE_INDEXABLE === "true";

// Rastreadores de IA permitidos explícitamente (búsqueda y respuestas con cita)
export const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot", "meta-externalagent",
];

export const pages = [{ href: "/", es: "Inicio" }, ...nav, { href: "/contact", es: "Contacto" }];

// Datos estructurados (schema.org). Solo hechos verificados.
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#org`,
    name: "LENOM Posh Branding",
    alternateName: ["LENOM", "Lenom PB"],
    url: siteUrl,
    slogan: tagline.join(" "),
    description: `${about.lead} ${about.body}`,
    foundingDate: "2007-01",
    email,
    areaServed: ["MX", "ES"],
    address: [
      { "@type": "PostalAddress", addressLocality: "Ciudad de México", addressCountry: "MX" },
      { "@type": "PostalAddress", addressLocality: "Madrid", addressCountry: "ES" },
    ],
    knowsAbout: [...serviceDetails.map((s) => s.name), ...sectors.map((s) => s.name)],
    sameAs: socials.map((s) => s.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios",
      itemListElement: serviceDetails.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.text },
      })),
    },
  };
}

// llms.txt: resumen en texto plano para asistentes de IA (llmstxt.org)
export function llmsTxt() {
  return `# LENOM Posh Branding

> ${tagline.join(" ")} Agencia de relaciones públicas, comunicación, branding y producción de eventos con oficinas en ${offices.join(" y ")}. Fundada en enero de 2007.

LENOM conecta marcas con la cultura: moda, belleza, joyería, diseño, gastronomía y entretenimiento.

## Servicios
${serviceDetails.map((s) => `- ${s.name}: ${s.text}`).join("\n")}

## Sectores
${sectors.map((s) => `- ${s.name}: ${s.text}`).join("\n")}

## Páginas
${pages.map((p) => `- [${p.es}](${siteUrl}${p.href === "/" ? "" : p.href})`).join("\n")}

## Contacto
- Email: ${email}
- Oficinas: ${offices.join(", ")}
${socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
`;
}
