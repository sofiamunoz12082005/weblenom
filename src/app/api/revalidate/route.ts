import { revalidateTag } from "next/cache";
import { env } from "@/lib/env";

// Refresca las galerías al momento (además del refresco automático cada hora).
// Uso: POST /api/revalidate con cabecera Authorization: Bearer <CRON_SECRET>. También lo llama el cron diario.
async function handle(req: Request) {
  if (!env.cronSecret || req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  revalidateTag("drive", "max");
  return Response.json({ revalidated: true });
}
export const GET = handle;
export const POST = handle;
