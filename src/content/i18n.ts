// Textos de la interfaz en los dos idiomas. Español por defecto.
export type Lang = "es" | "en";

export const dict = {
  es: {
    "nav./about": "Nosotros",
    "nav./what-we-do": "Qué hacemos",
    "nav./brands": "Marcas",
    "nav./monte-y-monte": "Monte y Monte",
    "nav./gallery": "Galería",
    "nav./contact": "Contacto",
    "nav./": "Inicio",
    menu: "Menú",
    close: "Cerrar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    viewGallery: "Ver galería",
    contact: "Contacto",
    cookieTitle: "Cookies",
    cookieText:
      "Esta web no usa cookies propias de seguimiento. Para mostrar los posts de Instagram se carga contenido de Instagram, que puede usar cookies. ¿Lo permites?",
    cookieAccept: "Aceptar",
    cookieReject: "Solo necesarias",
    cookieEnable: "Activar Instagram",
    igBlocked: "Para ver los posts, acepta el contenido de Instagram.",
    igOpen: "Ver post en Instagram",
    autoOn: "Recorrido automático",
    autoPaused: "Auto en pausa",
    autoOff: "Auto apagado",
  },
  en: {
    "nav./about": "About us",
    "nav./what-we-do": "What we do",
    "nav./brands": "Our brands",
    "nav./monte-y-monte": "Monte y Monte",
    "nav./gallery": "Gallery",
    "nav./contact": "Get in touch",
    "nav./": "Home",
    menu: "Menu",
    close: "Close",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    viewGallery: "View gallery",
    contact: "Contact",
    cookieTitle: "Cookies",
    cookieText:
      "This site sets no tracking cookies of its own. Showing Instagram posts loads content from Instagram, which may use cookies. Do you allow it?",
    cookieAccept: "Accept",
    cookieReject: "Necessary only",
    cookieEnable: "Enable Instagram",
    igBlocked: "To see the posts, accept Instagram content.",
    igOpen: "View post on Instagram",
    autoOn: "Auto tour",
    autoPaused: "Auto paused",
    autoOff: "Auto off",
  },
} as const;

export type Key = keyof (typeof dict)["es"];
