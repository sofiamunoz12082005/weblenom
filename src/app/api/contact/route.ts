import { env } from "@/lib/env";
import { sendMail } from "@/lib/mail";

const hits = new Map<string, number[]>();

// Formulario de contacto → email a LENOM. Anti-spam: campo trampa + tiempo mínimo + límite por IP.
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= 5) return Response.json({ error: "Demasiados envíos. Prueba más tarde." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "Datos no válidos" }, { status: 400 });
  const { name, email, company, message, website, startedAt } = body as Record<string, string>;

  if (website || now - Number(startedAt) < 3000) return Response.json({ ok: true }); // bot: fingimos éxito
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email ?? "") || !message?.trim() || message.length > 5000) {
    return Response.json({ error: "Revisa nombre, email y mensaje." }, { status: 400 });
  }

  try {
    await sendMail({
      to: env.contactEmail,
      replyTo: email,
      subject: `Nuevo contacto web: ${name}${company ? ` (${company})` : ""}`,
      text: `Nombre: ${name}\nEmail: ${email}\nEmpresa: ${company || "-"}\n\n${message}`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return Response.json({ error: "No se pudo enviar. Escríbenos directamente." }, { status: 500 });
  }
}
