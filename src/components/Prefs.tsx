"use client";
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { dict, type Key, type Lang } from "@/content/i18n";

// Idioma y consentimiento de cookies. Se guardan en este navegador (localStorage), sin servidor.
type Consent = "unset" | "all" | "necessary";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; consent: Consent; setConsent: (c: Consent) => void };

const PrefsCtx = createContext<Ctx>({ lang: "es", setLang: () => {}, t: (k) => dict.es[k], consent: "unset", setConsent: () => {} });
export const usePrefs = () => useContext(PrefsCtx);

function store(key: string) {
  const subs = new Set<() => void>();
  return {
    get: () => (typeof window === "undefined" ? null : localStorage.getItem(key)),
    set: (v: string) => { localStorage.setItem(key, v); subs.forEach((f) => f()); },
    sub: (f: () => void) => { subs.add(f); window.addEventListener("storage", f); return () => { subs.delete(f); window.removeEventListener("storage", f); }; },
  };
}
const langStore = store("lenom-lang");
const consentStore = store("lenom-consent");

export default function Prefs({ children }: { children: React.ReactNode }) {
  const rawLang = useSyncExternalStore(langStore.sub, langStore.get, () => null);
  const rawConsent = useSyncExternalStore(consentStore.sub, consentStore.get, () => null);
  const lang: Lang = rawLang === "en" ? "en" : "es";
  const consent: Consent = rawConsent === "all" || rawConsent === "necessary" ? rawConsent : "unset";
  const setLang = useCallback((l: Lang) => langStore.set(l), []);
  const setConsent = useCallback((c: Consent) => consentStore.set(c), []);
  const t = useCallback((k: Key) => dict[lang][k], [lang]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return <PrefsCtx.Provider value={{ lang, setLang, t, consent, setConsent }}>{children}<CookieBanner /></PrefsCtx.Provider>;
}

function CookieBanner() {
  const { t, consent, setConsent } = usePrefs();
  const [ready, setReady] = useState(false);
  useEffect(() => { const id = setTimeout(() => setReady(true), 1200); return () => clearTimeout(id); }, []);
  if (consent !== "unset" || !ready) return null;
  return (
    <div role="dialog" aria-label={t("cookieTitle")} className="fixed inset-x-3 bottom-3 z-[70] max-w-md rounded-sm bg-ink p-5 text-white shadow-2xl md:inset-x-auto md:right-8 md:bottom-8">
      <p className="label mb-2 text-white/50">{t("cookieTitle")}</p>
      <p className="mb-4 text-sm leading-relaxed text-white/80">{t("cookieText")}</p>
      <div className="flex gap-3">
        <button onClick={() => setConsent("all")} className="label rounded-full bg-white px-5 py-2.5 text-ink">{t("cookieAccept")}</button>
        <button onClick={() => setConsent("necessary")} className="label rounded-full border border-white/30 px-5 py-2.5">{t("cookieReject")}</button>
      </div>
    </div>
  );
}
