# LENOM · Web (prototipo no oficial)

Next.js 16 · TypeScript · Tailwind 4 · GSAP + Lenis · Vercel.

```bash
npm install && npm run dev
```

## Contenido
- Textos: `src/content/site.ts` · Fotos del hero: `src/content/hero.ts` + `public/hero/`
- Fotos y vídeos: Google Drive (abajo) · Instagram: `src/lib/instagram.ts`

## Google Drive (sin programar)
```
LENOM Web/
  Monte y Monte/  Gallery/  Brands/  Hero/
    Subidas/      ← el equipo sube aquí (no se publica)
    Aprobadas/    ← mover aquí = publicar
      <Álbum>/    ← opcional: un evento o una marca (descripción de la carpeta = texto de la marca)
```
1. Google Cloud → crear proyecto → activar **Google Drive API** → crear **cuenta de servicio** → clave JSON.
2. Compartir la carpeta `LENOM Web` con el email de la cuenta de servicio como **Lector**.
3. En Vercel añadir las variables de `.env.example`.

La web solo lee `Aprobadas` y comprueba la carpeta antes de servir cada archivo. Se refresca cada hora (o al instante con `/api/revalidate`).

## Tareas automáticas (`vercel.json`)
- Día 1 de cada mes, 9:00 (Madrid): email a `REMINDER_EMAIL` para subir material, con el nº de archivos pendientes.
- Diario: refresco de galerías. Semanal: renovación de tokens de Instagram.
