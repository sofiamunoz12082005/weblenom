import Link from "next/link";

export default function Soon({ title }: { title: string }) {
  return (
    <main className="flex min-h-[100svh] flex-col justify-end px-5 pb-16 md:px-10">
      <p className="label mb-4 text-mute">En construcción</p>
      <h1 className="font-serif text-[16vw] leading-[0.9] md:text-[10vw]">{title}</h1>
      <Link href="/" className="label mt-10 border-b border-current self-start">Volver a la Home</Link>
    </main>
  );
}
