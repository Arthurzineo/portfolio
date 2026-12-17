"use client";

/**
 * Tiny external stores read with useSyncExternalStore. Keeping this state
 * outside React means the server render (Focus Mode, Portuguese, home) never
 * disagrees with hydration. The URL selects the map and the inline script
 * sets the language before hydration.
 */
import { useSyncExternalStore } from "react";
import { isNodeId, type Selection } from "@/content/graph";
import type { Lang } from "@/content/portfolio";

export type Mode = "neural" | "focus";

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

// Probe only after hydration. The map uses Three.js and requires WebGL 2.
let supported: boolean | undefined;
export function hasWebGL() {
  if (supported === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      supported = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      supported = false;
    }
  }
  return supported;
}
export const useWebGL = () => useSyncExternalStore(subscribe, hasWebGL, () => false);

export function setMode(mode: Mode) {
  window.location.hash = mode === "neural" ? "/core" : "inicio";
}

export function useMode(): Mode {
  return useSyncExternalStore(
    subscribeHash,
    () => (location.hash.startsWith("#/") && hasWebGL() ? "neural" : "focus"),
    () => "focus",
  );
}

// Language --------------------------------------------------------------
const readLang = (): Lang => (document.documentElement.lang.startsWith("en") ? "en" : "pt");
export function setLang(lang: Lang) {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  remember("synapse-lang", lang);
  emit();
}
export const useLang = () => useSyncExternalStore(subscribe, readLang, (): Lang => "pt");

// Selection (kept in the URL hash so back/forward and deep links work) ----
function readSelection(): Selection {
  const raw = window.location.hash.slice(2);
  if (raw === "about") return "about";
  return window.location.hash.startsWith("#/") && isNodeId(raw) ? raw : "core";
}
function subscribeHash(l: () => void) {
  window.addEventListener("hashchange", l);
  return () => window.removeEventListener("hashchange", l);
}
export function select(selection: Selection) {
  window.location.hash = `/${selection}`;
}
export const useSelection = () => useSyncExternalStore(subscribeHash, readSelection, (): Selection => "core");

// Media queries -----------------------------------------------------------
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (l) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", l);
      return () => mq.removeEventListener("change", l);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useCompact = () => useMediaQuery("(max-width: 900px)");
