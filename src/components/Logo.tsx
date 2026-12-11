import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="LENOM, inicio" className={`flex items-center gap-2 font-sans text-[15px] font-semibold tracking-[0.2em] ${className}`}>
      <span className="dot !h-3 !w-3" aria-hidden />
      LENOM
    </Link>
  );
}
