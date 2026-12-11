// Tipos compartidos (cliente y servidor).
export type MediaItem = {
  id: string;
  name: string;
  kind: "image" | "video";
  album: string | null;
  width?: number;
  height?: number;
  createdTime: string;
  src: string; // ruta pública servida por /api/media/[id]
};

