"use client";
import { useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, startedAt: startedAt.current }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) setState("ok");
    else { setError(json.error ?? "No se pudo enviar."); setState("error"); }
  }

  if (state === "ok") {
    return <p className="font-serif text-5xl">Gracias. Te escribimos pronto.</p>;
  }

  const field = "w-full border-b border-line bg-transparent py-4 text-xl outline-none transition-colors focus:border-ink";
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <label className="block"><span className="label text-mute">Nombre</span><input name="name" required className={field} autoComplete="name" /></label>
      <label className="block"><span className="label text-mute">Email</span><input name="email" type="email" required className={field} autoComplete="email" /></label>
      <label className="block"><span className="label text-mute">Empresa / marca</span><input name="company" className={field} autoComplete="organization" /></label>
      <label className="block"><span className="label text-mute">Mensaje</span><textarea name="message" required rows={4} maxLength={5000} className={field} /></label>
      {/* Campo trampa para bots: invisible para personas */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <button disabled={state === "sending"} className="label rounded-full bg-ink px-8 py-4 text-white transition hover:bg-lenom hover:text-ink disabled:opacity-50">
        {state === "sending" ? "Enviando…" : "Enviar"}
      </button>
      {state === "error" && <p role="alert" className="text-red-700">{error}</p>}
    </form>
  );
}
