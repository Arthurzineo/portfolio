"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Copy, Minus, Square, X, Check, FolderOpen, RotateCcw, LayoutList } from "lucide-react";
import { setLang, useLang } from "@/lib/stores";
import { Art, Paint } from "./Artwork";
import { catalog, aliases, shortcuts } from "./catalog";
import { DocumentView, PlainView } from "./Files";
import { Terminal } from "./Terminal";
import { Panel, Dock, type Menu } from "./Panel";
import {
  box,
  clampRect,
  drag,
  iconGrid,
  iconPoint,
  read,
  save,
  useScreen,
  type Win,
  type Positions,
  type Point,
} from "./layout";

const wallpapers = [
  { id: "peak", pt: "Dragon’s Peak", en: "Dragon’s Peak" },
  { id: "mountains", pt: "Serra", en: "Mountains" },
  { id: "waves", pt: "Ondas", en: "Waves" },
  { id: "night", pt: "Noite", en: "Night" },
];
const start: Win[] = [{ id: "terminal", slot: 0 }];
const knownIds = new Set(catalog("pt").byId.keys());
const first = (list: Win[]) => list.findLast((w) => !w.min);
function raise(list: Win[], id: string, launch = false) {
  const win: Win = list.find((w) => w.id === id) ?? { id, slot: list.length };
  const nav = win.navigation;
  if (launch && nav && nav.list[nav.at] !== id)
    return [...list.filter((w) => w.id !== id), { ...win, navigation: undefined, min: false }];
  return [...list.filter((w) => w.id !== id), { ...win, min: false }];
}

export default function Desktop() {
  const lang = useLang();
  const fs = useMemo(() => catalog(lang), [lang]);
  const { tr } = fs;
  const s = useScreen();
  const [wins, windows] = useState(start);
  const [menu, show] = useState<Menu>(null);
  const [plain, setPlain] = useState(false);
  const [layout, arrange] = useState<Positions>({});
  const [motion, moving] = useState<{ id: string; point: Point } | null>(null);
  const [context, options] = useState<Point | null>(null);
  const [wall, setWall] = useState(wallpapers[0].id);
  const [ready, hydrate] = useState(false);
  const before = useRef<string[]>([]);
  const top = first(wins);
  const g = iconGrid(s, wall === "peak");
  const icons = s.mobile ? shortcuts : [...shortcuts, "bin"];
  const layoutKey = "layout-" + (s.mobile ? "mobile" : "desktop");
  const activeId = top?.id;
  useEffect(() => {
    if (plain || menu || context || !activeId || activeId === "terminal") return;
    const region = document.querySelector<HTMLElement>(".window[data-active=true]");
    if (region && !region.contains(document.activeElement)) region.focus({ preventScroll: true });
  }, [activeId, plain, menu, context]);
  const closePop = useCallback(() => {
    show(null);
    options(null);
  }, []);
  const open = useCallback(
    (id: string) => {
      closePop();
      windows((list) => raise(list, id, true));
    },
    [closePop],
  );
  const focusWindow = (id: string) => windows((list) => raise(list, id));
  const update = (id: string, patch: Partial<Win>) =>
    windows((list) => list.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  const close = (id: string) => windows((list) => list.filter((w) => w.id !== id));
  const task = (id: string) => {
    closePop();
    if (top?.id === id) update(id, { min: true });
    else focusWindow(id);
  };
  function toggle() {
    closePop();
    if (top) {
      before.current = wins.filter((w) => !w.min).map((w) => w.id);
      windows(wins.map((w) => ({ ...w, min: true })));
    } else {
      windows(wins.map((w) => ({ ...w, min: before.current.length > 0 && !before.current.includes(w.id) })));
      before.current = [];
    }
  }
  function restore() {
    arrange({});
    save(layoutKey, "{}");
    closePop();
  }
  function reset() {
    restore();
    windows(start);
    before.current = [];
  }
  function view(value: boolean) {
    closePop();
    setPlain(value);
    window.history.pushState(null, "", value ? "#perfil" : location.pathname + location.search);
  }
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      hydrate(true);
      // Leave the shortcuts accessible on short displays, particularly in landscape.
      if (window.innerHeight < 580) windows((list) => (list === start ? [{ ...start[0], min: true }] : list));
      const wallpaper = read("wallpaper");
      if (wallpapers.some((w) => w.id === wallpaper)) setWall(wallpaper);
    });
    return () => cancelAnimationFrame(timer);
  }, []);
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      try {
        const pairs = Object.entries(JSON.parse(read(layoutKey) || "{}") as Positions);
        arrange(Object.fromEntries(pairs.filter(([, p]) => Number.isFinite(p.x) && Number.isFinite(p.y))));
      } catch {
        arrange({});
      }
    });
    return () => cancelAnimationFrame(timer);
  }, [layoutKey]);
  useEffect(() => {
    const follow = () => {
      const id = location.hash.replace(/^#\/?/, "");
      setPlain(id === "perfil");
      const dest = knownIds.has(id) ? id : aliases[id];
      if (dest && knownIds.has(dest)) open(dest);
    };
    const timer = requestAnimationFrame(follow);
    window.addEventListener("hashchange", follow);
    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener("hashchange", follow);
    };
  }, [open]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]") || plain) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        options(null);
        show((m) => (m === "apps" ? null : "apps"));
      }
      if (e.key === "Escape") {
        if (menu || context) closePop();
        else if (top) windows((list) => list.filter((w) => w.id !== top.id));
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [closePop, context, menu, plain, top]);
  const positions: Positions = {};
  const taken = new Set<Point>();
  const cells = Array.from({ length: g.cols * g.rows }, (_, i) => ({
    x: g.offset + Math.floor(i / g.rows) * g.cw,
    y: g.top + (i % g.rows) * g.ch,
  }));
  function available(point: Point) {
    const distance = (p: Point) => (p.x - point.x) ** 2 + (p.y - point.y) ** 2;
    let best = point,
      min = Infinity;
    for (const cell of cells) {
      if (taken.has(cell)) continue;
      const d = distance(cell);
      if (d < min) {
        min = d;
        best = cell;
      }
    }
    return best;
  }
  for (const [i, id] of icons.entries()) {
    const p = layout[id];
    const pos = available(p ? { x: p.x * s.width, y: p.y * (s.height - s.reserve) } : iconPoint(i, g, s.mobile));
    positions[id] = pos;
    taken.add(pos);
  }
  function settings() {
    return (
      <div className="reader scroll prefs">
        <h3>{tr("Papel de parede", "Wallpaper")}</h3>
        <div className="walls">
          {wallpapers.map((w) => (
            <button
              key={w.id}
              aria-pressed={w.id === wall}
              onClick={() => {
                setWall(w.id);
                save("wallpaper", w.id);
              }}
            >
              <span className={w.id}>{wall === w.id && <Check />}</span>
              {w[lang]}
            </button>
          ))}
        </div>
        <h3>{tr("Idioma", "Language")}</h3>
        <button className="action" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>
          Português
        </button>
        <button className="action" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
          English
        </button>
        <h3>{tr("Área de trabalho", "Desktop")}</h3>
        <button className="action" onClick={restore}>
          <RotateCcw size={16} />
          {tr("Organizar ícones", "Arrange icons")}
        </button>
        <button className="action" onClick={() => view(true)}>
          <LayoutList size={16} />
          {tr("Ver em lista", "Read as a list")}
        </button>
      </div>
    );
  }
  return (
    <>
      <Paint />
      <div className={"desktop " + wall} data-plain={plain} data-ready={ready} onPointerDown={closePop}>
        <Panel
          {...{ fs, open, wins, menu, task, toggle, reset }}
          show={(m) => {
            options(null);
            show(m);
          }}
          active={top?.id}
          plain={() => view(true)}
        />
        <main
          className="surface"
          aria-label={tr("Área de trabalho", "Desktop")}
          onContextMenu={(e) => {
            if (e.target !== e.currentTarget) return;
            e.preventDefault();
            options({
              x: Math.min(e.clientX, s.width - 244),
              y: Math.max(0, Math.min(e.clientY - s.bar, s.height - 188)),
            });
          }}
        >
          {icons.map((id) => {
            const origin = positions[id];
            const current = motion?.id === id ? motion.point : origin;
            const item = fs.get(id);
            return (
              <button
                key={id}
                data-icon={id}
                data-dragging={motion?.id === id}
                className="shortcut"
                style={{ left: current.x, top: current.y, width: g.cw, height: g.ch }}
                onClick={() => open(id)}
                onPointerDown={(e) => {
                  let pos = origin;
                  drag(
                    e,
                    (dx, dy) => {
                      pos = {
                        x: Math.max(0, Math.min(s.width - g.cw, origin.x + dx)),
                        y: Math.max(0, Math.min(s.height - g.ch - s.reserve, origin.y + dy)),
                      };
                      moving({ id, point: pos });
                    },
                    (cancel) => {
                      moving(null);
                      if (cancel) return;
                      taken.clear();
                      const next = available(pos);
                      const other = icons.find((key) => positions[key].x === next.x && positions[key].y === next.y);
                      const normalized = (p: Point) => ({ x: p.x / s.width, y: p.y / (s.height - s.reserve) });
                      const result = { ...layout, [id]: normalized(next) };
                      if (other && other !== id) result[other] = normalized(origin);
                      arrange(result);
                      save(layoutKey, JSON.stringify(result));
                    },
                  );
                }}
              >
                <Art item={item} size={s.mobile ? 42 : 50} />
                <span>{item.name}</span>
              </button>
            );
          })}
          {[...wins]
            .sort((a, b) => a.slot - b.slot || a.id.localeCompare(b.id))
            .map((win) => {
              const i = wins.indexOf(win);
              const item = fs.get(win.id),
                active = top?.id === win.id;
              const rect = box(win, item, s, wall === "peak");
              const nav = win.navigation;
              const current = nav ? fs.get(nav.list[nav.at]) : item;
              const title =
                item.kind === "terminal"
                  ? "Terminal — arthur@portfolio: ~"
                  : item.kind === "text"
                    ? item.name + " — Mousepad"
                    : item.kind === "folder" || item.kind === "bin"
                      ? current.name + " — Thunar"
                      : item.name;
              return (
                <section
                  key={win.id}
                  role="region"
                  tabIndex={-1}
                  aria-label={current.name}
                  data-window={win.id}
                  data-active={active}
                  data-max={!!win.max}
                  hidden={win.min}
                  className="window"
                  style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height, zIndex: 10 + i }}
                  onPointerDownCapture={() => {
                    if (!active) focusWindow(win.id);
                  }}
                  onFocusCapture={() => {
                    if (!active) focusWindow(win.id);
                  }}
                >
                  <div
                    className="titlebar"
                    onDoubleClick={(e) => {
                      if (!(e.target as Element).closest("button")) update(win.id, { max: !win.max });
                    }}
                    onPointerDown={(e) => {
                      if (win.max || s.mobile || (e.target as Element).closest("button")) return;
                      drag(e, (dx, dy) =>
                        update(win.id, { rect: clampRect({ ...rect, x: rect.x + dx, y: rect.y + dy }, s) }),
                      );
                    }}
                  >
                    <Art item={current} size={22} />
                    <strong>{title}</strong>
                    <div>
                      <button
                        aria-label={tr("Minimizar", "Minimize")}
                        title={tr("Minimizar", "Minimize")}
                        onClick={() => update(win.id, { min: true })}
                      >
                        <Minus />
                      </button>
                      <button
                        aria-label={win.max ? tr("Restaurar", "Restore") : tr("Maximizar", "Maximize")}
                        title={win.max ? tr("Restaurar", "Restore") : tr("Maximizar", "Maximize")}
                        onClick={() => update(win.id, { max: !win.max })}
                      >
                        {win.max ? <Copy /> : <Square />}
                      </button>
                      <button
                        aria-label={tr("Fechar", "Close")}
                        title={tr("Fechar", "Close")}
                        onClick={() => close(win.id)}
                      >
                        <X />
                      </button>
                    </div>
                  </div>
                  <div className="client">
                    {win.id === "terminal" ? (
                      <Terminal
                        active={ready && active && !menu && !plain && !context && !s.mobile}
                        fs={fs}
                        open={open}
                        close={() => close("terminal")}
                      />
                    ) : win.id === "settings" ? (
                      settings()
                    ) : (
                      <DocumentView
                        {...{ item, fs, open }}
                        navigation={nav}
                        navigate={(navigation) => update(win.id, { navigation })}
                      />
                    )}
                  </div>
                  {!win.max && !s.mobile && (
                    <div
                      className="resize"
                      aria-hidden="true"
                      onPointerDown={(e) =>
                        drag(e, (dx, dy) =>
                          update(win.id, {
                            rect: clampRect(
                              {
                                ...rect,
                                width: Math.min(s.width - rect.x - 5, rect.width + dx),
                                height: Math.min(s.height - rect.y - 4, rect.height + dy),
                              },
                              s,
                            ),
                          }),
                        )
                      }
                    />
                  )}
                </section>
              );
            })}
          {context && (
            <div
              className="pop context"
              style={{ left: context.x, top: context.y }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button onClick={() => open("home")}>
                <FolderOpen />
                {fs.get("home").name}
              </button>
              <button onClick={() => open("terminal")}>
                <Art item={fs.get("terminal")} size={18} />
                Terminal
              </button>
              <button onClick={restore}>
                <RotateCcw />
                {tr("Organizar ícones", "Arrange icons")}
              </button>
              <button onClick={() => open("settings")}>
                <Art item={fs.get("settings")} size={18} />
                {fs.get("settings").name}
              </button>
            </div>
          )}
        </main>
        {!top?.max && <Dock {...{ fs, open, wins, task }} />}
      </div>
      {(!ready || plain) && (
        <div className="reading" data-visible={plain}>
          <PlainView fs={fs} back={() => view(false)} />
        </div>
      )}
    </>
  );
}
