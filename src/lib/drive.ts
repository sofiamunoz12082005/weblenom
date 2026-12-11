import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { JWT } from "google-auth-library";
import { env } from "./env";

/*
  Google Drive como gestor de contenido.

  Estructura (dentro de la carpeta raíz compartida con la cuenta de servicio):
    Monte y Monte/  Gallery/  Brands/  Hero/
      └─ Subidas/      ← el equipo sube aquí (nunca se publica)
      └─ Aprobadas/    ← mover aquí = aprobar
           └─ <Álbum>/ ← subcarpetas opcionales = colecciones (p. ej. un evento)

  La web solo lee "Aprobadas". La cuenta de servicio tiene permiso de solo lectura.
*/

export const collections = {
  "monte-y-monte": "Monte y Monte",
  gallery: "Gallery",
  brands: "Brands",
  hero: "Hero",
} as const;
export type Collection = keyof typeof collections;

import type { MediaItem } from "./drive-types";
export type { MediaItem };

const FOLDER = "application/vnd.google-apps.folder";
const API = "https://www.googleapis.com/drive/v3";

export const driveConfigured = () => Boolean(env.googleServiceAccount && env.driveRootFolderId);

let client: JWT | null = null;
async function token() {
  if (!client) {
    const sa = JSON.parse(env.googleServiceAccount!);
    client = new JWT({
      email: sa.client_email,
      key: sa.private_key,
      scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    });
  }
  const { token } = await client.getAccessToken();
  return token!;
}

export async function driveFetch(path: string, init: RequestInit = {}) {
  return fetch(`${API}${path}`, {
    ...init,
    headers: { ...init.headers, Authorization: `Bearer ${await token()}` },
    cache: "no-store",
  });
}

type DriveFile = {
  id: string;
  name: string;
  mimeType: string;
  createdTime: string;
  description?: string;
  imageMediaMetadata?: { width: number; height: number };
  videoMediaMetadata?: { width: number; height: number };
};

async function list(parent: string, query = ""): Promise<DriveFile[]> {
  const files: DriveFile[] = [];
  let pageToken = "";
  do {
    const q = encodeURIComponent(`'${parent}' in parents and trashed = false${query}`);
    const fields = encodeURIComponent(
      "nextPageToken, files(id,name,mimeType,createdTime,description,imageMediaMetadata(width,height),videoMediaMetadata(width,height))",
    );
    const res = await driveFetch(
      `/files?q=${q}&fields=${fields}&pageSize=1000&orderBy=createdTime desc&supportsAllDrives=true&includeItemsFromAllDrives=true${pageToken ? `&pageToken=${pageToken}` : ""}`,
    );
    if (!res.ok) throw new Error(`Drive ${res.status}: ${await res.text()}`);
    const data = await res.json();
    files.push(...data.files);
    pageToken = data.nextPageToken ?? "";
  } while (pageToken);
  return files;
}

async function child(parent: string, name: string) {
  const found = await list(parent, ` and mimeType = '${FOLDER}' and name = '${name.replace(/'/g, "\\'")}'`);
  return found[0]?.id ?? null;
}

/** ID de las carpetas "Aprobadas" (y sus álbumes) de una colección. */
export async function approvedFolders(collection: Collection) {
  const col = await child(env.driveRootFolderId!, collections[collection]);
  const approved = col && (await child(col, "Aprobadas"));
  if (!approved) return [];
  const albums = (await list(approved, ` and mimeType = '${FOLDER}'`)).map((f) => ({
    id: f.id,
    album: f.name as string | null,
    description: f.description ?? null,
  }));
  return [{ id: approved, album: null as string | null, description: null as string | null }, ...albums];
}

/** Archivos pendientes en "Subidas" (para el recordatorio). */
export async function pendingCount() {
  let total = 0;
  for (const name of Object.values(collections)) {
    const col = await child(env.driveRootFolderId!, name);
    const up = col && (await child(col, "Subidas"));
    if (up) total += (await list(up, ` and mimeType != '${FOLDER}'`)).length;
  }
  return total;
}

export type Album = { name: string; description: string | null; items: MediaItem[] };

/**
 * Medios aprobados de una colección, agrupados por álbum (subcarpeta).
 * La descripción de un álbum es la descripción de la carpeta en Drive (clic derecho → Información → Descripción).
 * Se cachea 1 hora; /api/revalidate lo refresca al momento.
 */
export async function getAlbums(collection: Collection): Promise<Album[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("drive", `drive:${collection}`);
  if (!driveConfigured()) return [];
  try {
    const folders = await approvedFolders(collection);
    const items = await getMedia(collection);
    return folders
      .filter((f) => f.album)
      .map((f) => ({ name: f.album!, description: f.description, items: items.filter((i) => i.album === f.album) }))
      .filter((a) => a.items.length);
  } catch (e) {
    console.error("[drive]", e);
    return [];
  }
}

/** Medios aprobados de una colección (lista plana, más nuevos primero). */
export async function getMedia(collection: Collection): Promise<MediaItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("drive", `drive:${collection}`);
  if (!driveConfigured()) return [];
  try {
    const folders = await approvedFolders(collection);
    const out: MediaItem[] = [];
    for (const f of folders) {
      for (const file of await list(f.id, ` and (mimeType contains 'image/' or mimeType contains 'video/')`)) {
        const meta = file.imageMediaMetadata ?? file.videoMediaMetadata;
        out.push({
          id: file.id,
          name: file.name.replace(/\.[^.]+$/, ""),
          kind: file.mimeType.startsWith("video/") ? "video" : "image",
          album: f.album,
          width: meta?.width,
          height: meta?.height,
          createdTime: file.createdTime,
          src: `/api/media/${file.id}`,
        });
      }
    }
    return out;
  } catch (e) {
    console.error("[drive]", e);
    return [];
  }
}

/** Comprueba que un archivo está dentro de alguna carpeta "Aprobadas". Evita servir material no aprobado. */
export async function isApproved(fileId: string) {
  const res = await driveFetch(`/files/${encodeURIComponent(fileId)}?fields=parents,mimeType,trashed&supportsAllDrives=true`);
  if (!res.ok) return null;
  const f = await res.json();
  if (f.trashed) return null;
  for (const c of Object.keys(collections) as Collection[]) {
    const ids = (await approvedFolders(c)).map((x) => x.id);
    if (f.parents?.some((p: string) => ids.includes(p))) return f.mimeType as string;
  }
  return null;
}
