// Hueco para fotografía o vídeo real de LENOM. Nunca usamos imágenes de stock.
type Props = { label?: string; tone?: "dark" | "mid" | "light"; className?: string };

const tones = {
  dark: "bg-[#161615] text-white/50",
  mid: "bg-[#cfcbc3] text-ink/50",
  light: "bg-bone text-ink/40",
};

export default function Media({ label = "Material LENOM pendiente", tone = "mid", className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${tones[tone]} ${className}`}>
      <span className="label absolute bottom-3 left-3">{label}</span>
    </div>
  );
}
