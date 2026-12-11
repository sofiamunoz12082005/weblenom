import "server-only";
import { env } from "./env";

// Envío de emails con Resend (API REST, sin SDK).
export async function sendMail(opts: { to: string; subject: string; text: string; replyTo?: string }) {
  if (!env.resendApiKey) throw new Error("RESEND_API_KEY no configurada");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.mailFrom, to: [opts.to], subject: opts.subject, text: opts.text, reply_to: opts.replyTo }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
