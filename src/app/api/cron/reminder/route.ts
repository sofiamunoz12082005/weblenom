import { env } from "@/lib/env";
import { driveConfigured, pendingCount } from "@/lib/drive";
import { sendMail } from "@/lib/mail";

// Recordatorio mensual (Vercel Cron, día 1 de cada mes). Ver vercel.json.
export async function GET(req: Request) {
  if (!env.cronSecret || req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!env.reminderEmail) return Response.json({ skipped: "REMINDER_EMAIL no configurado" });

  const pending = driveConfigured() ? await pendingCount() : 0;
  const folder = env.driveRootFolderId ? `https://drive.google.com/drive/folders/${env.driveRootFolderId}` : "(carpeta de Drive)";

  await sendMail({
    to: env.reminderEmail,
    subject: "LENOM Web · Toca subir fotos y vídeos del mes",
    text: [
      "¡Hola!",
      "",
      "Es momento de subir las fotos y vídeos nuevos a la web de LENOM.",
      "",
      "1. Entra en la carpeta: " + folder,
      "2. Sube el material a la carpeta «Subidas» de cada sección (Monte y Monte, Gallery, Brands, Hero).",
      "3. Cuando esté revisado, muévelo a «Aprobadas». Solo lo aprobado aparece en la web.",
      "",
      pending ? `Ahora mismo hay ${pending} archivo(s) en «Subidas» esperando aprobación.` : "",
      "Consejo: fotos horizontales y verticales de buena calidad; vídeos MP4 de menos de 60 s.",
    ].join("\n"),
  });
  return Response.json({ sent: true, pending });
}
