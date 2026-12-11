import type { CSSProperties } from "react";

// Hueco para fotografía o vídeo real de LENOM. Nunca usamos imágenes de stock.
// Mientras no hay foto, el hueco cambia de color (paleta sacada de los eventos de @lenom.es)
// y la luz se mueve despacio, para que se imagine cómo quedará con fotos reales.
const palettes = [
  ["#6b1d1a", "#b3261e", "#3a2419", "#c26a2e"], // rojos y velas
  ["#d9a441", "#c26a2e", "#e9e2d6", "#8a5a2b"], // ámbar y dorado
  ["#14161c", "#2f3a4a", "#6fb7b3", "#1f2a2e"], // noche y azul turquesa
  ["#e0612b", "#b3261e", "#f0c9a0", "#6b1d1a"], // terracota
  ["#e9e2d6", "#cfc4b2", "#a89a84", "#f4efe6"], // hueso y piedra
  ["#3a2419", "#6b1d1a", "#d9a441", "#1b1412"], // madera y oro
];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

type Props = { label?: string; tone?: "dark" | "mid" | "light"; className?: string; seed?: number };

export default function Media({ label = "Material LENOM pendiente", tone = "mid", className = "", seed }: Props) {
  const n = seed ?? hash(label + tone + className);
  const p = palettes[n % palettes.length];
  const light = p === palettes[4] || (tone === "light" && n % 3 === 0);
  const style = {
    "--c1": p[0], "--c2": p[1], "--c3": p[2], "--c4": p[3],
    animationDelay: `-${n % 12}s`,
    animationDuration: `${12 + (n % 7)}s`,
  } as CSSProperties;
  return (
    <div className={`ph relative overflow-hidden ${light ? "text-ink/50" : "text-white/60"} ${className}`} style={style}>
      <span className="ph-light" style={{ animationDelay: `-${n % 9}s` }} aria-hidden />
      <span className="label absolute bottom-3 left-3 z-10">{label}</span>
    </div>
  );
}
