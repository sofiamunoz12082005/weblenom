import "server-only";

// Todas las claves viven en variables de entorno del servidor (Vercel). Nunca en el navegador.
export const env = {
  googleServiceAccount: process.env.GOOGLE_SERVICE_ACCOUNT_JSON, // JSON de la cuenta de servicio
  driveRootFolderId: process.env.DRIVE_ROOT_FOLDER_ID, // carpeta "LENOM Web" compartida con la cuenta de servicio
  resendApiKey: process.env.RESEND_API_KEY,
  mailFrom: process.env.MAIL_FROM ?? "LENOM Web <onboarding@resend.dev>",
  contactEmail: process.env.CONTACT_EMAIL ?? "elenlace@lenom-pb.com",
  reminderEmail: process.env.REMINDER_EMAIL, // persona que sube fotos (pendiente)
  cronSecret: process.env.CRON_SECRET,
};
