"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/content/portfolio";

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function remember(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this visit only.
  }
}

// Language --------------------------------------------------------------
const readLang = (): Lang => (document.documentElement.lang.startsWith("en") ? "en" : "pt");
export function setLang(lang: Lang) {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  remember("synapse-lang", lang);
  emit();
}
export const useLang = () => useSyncExternalStore(subscribe, readLang, (): Lang => "pt");
