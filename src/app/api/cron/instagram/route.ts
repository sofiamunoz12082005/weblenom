import { env } from "@/lib/env";
import { instagramTokenEnvKeys } from "@/lib/instagram";

// Renueva los tokens de Instagram (duran 60 días; renovarlos los alarga otros 60).
export async function GET(req: Request) {
  if (!env.cronSecret || req.headers.get("authorization") !== `Bearer ${env.cronSecret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const result: Record<string, string> = {};
  for (const key of instagramTokenEnvKeys) {
    const token = process.env[key];
    if (!token) { result[key] = "sin configurar"; continue; }
    const res = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`);
    result[key] = res.ok ? "renovado" : `error ${res.status}`;
  }
  return Response.json(result);
}
