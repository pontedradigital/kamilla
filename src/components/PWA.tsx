"use client";

import { useEffect } from "react";

/** Registra o service worker só em produção (no desenvolvimento ele atrapalharia a atualização). */
export default function PWA() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
