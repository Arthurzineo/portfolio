import { useSyncExternalStore, type PointerEvent as ReactPointerEvent } from "react";
import type { Entry } from "./catalog";

export type Point = { x: number; y: number };
export type Rect = Point & { width: number; height: number };
export type Navigation = { list: string[]; at: number };
export type Win = { id: string; navigation?: Navigation; min?: boolean; max?: boolean; rect?: Rect; slot: number };
export type Positions = Record<string, Point>;

function subscribe(onResize: () => void) {
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}
export function useScreen() {
  const value = useSyncExternalStore(
    subscribe,
    () => window.innerWidth + " " + window.innerHeight,
    () => "1440 900",
  );
  const [width, outerHeight] = value.split(" ").map(Number);
  const mobile = width <= 740;
  const bar = mobile ? 40 : 38;
  const reserve = mobile ? 74 : 86;
  const height = outerHeight - bar;
  return { width, height, mobile, reserve, bar };
}
export type Screen = ReturnType<typeof useScreen>;
const clamp = (x: number, min: number, max: number) => Math.min(Math.max(min, max), Math.max(min, x));

export function iconGrid(screen: Screen, peak = false) {
  const { width, height, mobile, reserve } = screen;
  const area = Math.max(height - reserve, 120);
  const rows = Math.max(1, Math.min(6, Math.floor((area - 12) / 74)));
  const compact = peak && mobile && width > height && height + screen.bar < 580;
  const cw = mobile ? Math.floor(compact ? Math.max(100, width / 4) : width / 3) : 108;
  const ch = mobile ? Math.floor(clamp(area * 0.15, 66, 94)) : Math.floor(clamp((area - 18) / rows, 70, 107));
  const cols = mobile ? 3 : Math.max(1, Math.floor((width - 12) / cw));
  const icons = mobile ? 2 : Math.max(rows, Math.floor((area - 12) / ch));
  return { cw, ch, cols, rows: icons, offset: mobile ? 0 : 12, top: mobile ? 6 : 13 };
}
export function iconPoint(i: number, g: ReturnType<typeof iconGrid>, mobile: boolean) {
  const col = mobile ? i % 3 : i === 6 ? g.cols - 1 : Math.floor(i / g.rows);
  const row = mobile ? Math.floor(i / 3) : i === 6 ? g.rows - 1 : i % g.rows;
  return { x: g.offset + col * g.cw, y: g.top + row * g.ch };
}
export function clampRect(rc: Rect, s: Screen): Rect {
  const width = clamp(rc.width, Math.min(430, s.width - 12), s.width - 12);
  const height = clamp(rc.height, Math.min(270, s.height - 8), s.height - 8);
  return { width, height, x: clamp(rc.x, 4, s.width - width - 4), y: clamp(rc.y, 4, s.height - height - 4) };
}
export function box(win: Win, item: Entry, s: Screen, peak: boolean): Rect {
  const { width, height, mobile, reserve } = s;
  if (win.max) return { x: 0, y: 0, width, height };
  const area = Math.max(height - reserve, 120);
  const shell = item.kind === "terminal";
  if (mobile) {
    const belowIcons = iconGrid(s).ch * 2 + 12;
    const belowDragon = peak ? Math.min(Math.round(height * 0.33), area - 330) : 0;
    const y = shell && area >= 460 ? Math.max(belowIcons, belowDragon) : 4;
    return { x: 6, y, width: width - 12, height: Math.min(area - y, shell ? 410 : area) };
  }
  if (win.rect) return clampRect(win.rect, s);
  // Keep the dragon's head visible beside the initial terminal, or above it on portrait tablets.
  if (peak && shell) {
    const portrait = height > width;
    const right = Math.min(
      Math.round((width + 758) / 2),
      portrait ? width - 120 : Math.max(556, Math.round(width * 0.65)),
    );
    const x = Math.max(126, right - 758);
    const h = Math.min(418, area - 18);
    const y = Math.max(Math.round((area - h) / 2), portrait ? Math.round(height * 0.33) : 0);
    return clampRect({ x, y: Math.min(y, area - h - 5), width: right - x, height: h }, s);
  }
  const folder = item.kind === "folder" || item.kind === "bin";
  const large = item.kind === "project" || item.kind === "chart";
  const w = large
    ? Math.min(916, width - 104)
    : Math.min(shell ? 758 : folder ? 842 : item.kind === "settings" ? 550 : 730, width - 240);
  const h = Math.min(large ? 720 : shell ? 418 : folder ? 490 : 560, area - 18);
  const shift = (win.slot % 5) * 21;
  return clampRect(
    {
      x: Math.round((width - w) / 2) + shift,
      y: Math.min(area - h - 5, Math.round((area - h) / 2) + shift),
      width: w,
      height: h,
    },
    s,
  );
}

// Capture a single pointer. Delay dragging until the visitor has moved past click slop.
export function drag(
  e: ReactPointerEvent<HTMLElement>,
  move: (dx: number, dy: number) => void,
  finish?: (cancel: boolean) => void,
) {
  if (!e.isPrimary || e.button !== 0) return;
  const el = e.currentTarget;
  const { clientX, clientY, pointerId } = e;
  let moving = false;
  el.setPointerCapture(pointerId);
  const onMove = (ev: PointerEvent) => {
    if (ev.pointerId !== pointerId) return;
    const dx = ev.clientX - clientX,
      dy = ev.clientY - clientY;
    if (!moving && Math.hypot(dx, dy) < 5) return;
    moving = true;
    move(dx, dy);
  };
  const end = (ev: PointerEvent) => {
    if (ev.pointerId !== pointerId) return;
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerup", end);
    el.removeEventListener("pointercancel", end);
    el.removeEventListener("lostpointercapture", end);
    if (!moving) return;
    const swallow = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };
    el.addEventListener("click", swallow, true);
    window.setTimeout(() => el.removeEventListener("click", swallow, true), 0);
    finish?.(ev.type !== "pointerup");
  };
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  el.addEventListener("lostpointercapture", end);
}
export function read(key: string) {
  try {
    return localStorage.getItem("desk-" + key) ?? "";
  } catch {
    return "";
  }
}
export function save(key: string, value: string) {
  try {
    localStorage.setItem("desk-" + key, value);
  } catch {
    /* Session-only layout in private browsing. */
  }
}
