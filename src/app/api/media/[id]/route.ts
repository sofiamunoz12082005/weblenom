import { driveConfigured, driveFetch, isApproved } from "@/lib/drive";

// Sirve una foto o vídeo de Drive SOLO si está en una carpeta "Aprobadas".
// La CDN de Vercel lo guarda en caché, así Drive apenas recibe peticiones.
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!driveConfigured() || !/^[\w-]{10,}$/.test(id)) return new Response("Not found", { status: 404 });

  const mime = await isApproved(id);
  if (!mime) return new Response("Not found", { status: 404 });

  const range = req.headers.get("range");
  const upstream = await driveFetch(`/files/${id}?alt=media&supportsAllDrives=true`, {
    headers: range ? { Range: range } : {},
  });
  if (!upstream.ok && upstream.status !== 206) return new Response("Error", { status: 502 });

  const headers = new Headers({
    "Content-Type": mime,
    "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    "Accept-Ranges": "bytes",
  });
  for (const h of ["content-length", "content-range"]) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  return new Response(upstream.body, { status: upstream.status, headers });
}
