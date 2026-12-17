import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  LayoutList,
  Monitor,
  Power,
  RotateCcw,
  Search,
  Settings,
  Wifi,
  WifiOff,
} from "lucide-react";
import { setLang } from "@/lib/stores";
import { profile } from "@/content/portfolio";
import { Art } from "./Artwork";
import { Icon } from "./Icon";
import { apps, folders, fold, shortcuts, type Files, type Open } from "./catalog";
import type { Win } from "./layout";

export type Menu = "apps" | "places" | "clock" | "session" | "lang" | "network" | "windows" | null;
export type PanelProps = {
  fs: Files;
  open: Open;
  wins: Win[];
  active?: string;
  menu: Menu;
  show: (m: Menu) => void;
  task: Open;
  toggle: () => void;
  reset: () => void;
  plain: () => void;
};

function Calendar({ now, fs }: { now: Date; fs: Files }) {
  const [month, change] = useState(0);
  const { lang, tr } = fs;
  const start = new Date(now.getFullYear(), now.getMonth() + month, 1);
  const total = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  return (
    <div className="calendar">
      <div>
        <button onClick={() => change((m) => m - 1)} aria-label={tr("Anterior", "Previous")}>
          <ChevronLeft />
        </button>
        <button onClick={() => change(0)}>{start.toLocaleDateString(lang, { month: "long", year: "numeric" })}</button>
        <button onClick={() => change((m) => m + 1)} aria-label={tr("Próximo", "Next")}>
          <ChevronRight />
        </button>
      </div>
      <section>
        {(lang === "pt" ? "DSTQQSS" : "SMTWTFS").split("").map((v, i) => (
          <b key={i}>{v}</b>
        ))}
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            data-today={month === 0 && i === now.getDate() - 1}
            style={i === 0 ? { gridColumnStart: start.getDay() + 1 } : undefined}
          >
            {i + 1}
          </span>
        ))}
      </section>
    </div>
  );
}
function Launcher({ fs, open, plain }: { fs: Files; open: Open; plain: () => void }) {
  const [query, set] = useState("");
  const [index, focus] = useState(0);
  const { tr } = fs;
  const items = query.trim()
    ? fs.entries.filter((e) => fold([e.name, e.hint, e.id].join(" ")).includes(fold(query)))
    : Array.from(new Set([...shortcuts, ...apps, "resume", "photos"])).map(fs.get);
  const current = Math.min(index, items.length - 1);
  const launcher = useRef<HTMLDivElement>(null);
  useEffect(() => {
    launcher.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [current]);
  return (
    <div className="launcher" ref={launcher}>
      <div className="user">
        <Image unoptimized src={profile.portraits.headshot} width={960} height={1200} alt="" />
        <div>
          <strong>{profile.name}</strong>
          <small>arthur@portfolio</small>
        </div>
      </div>
      <label className="filter">
        <Search size={16} />
        <input
          type="search"
          aria-label={tr("Pesquisar arquivos e aplicativos", "Search files and applications")}
          autoFocus={window.matchMedia("(pointer:fine)").matches}
          placeholder={tr("Pesquisar arquivos e aplicativos", "Search files and applications")}
          role="combobox"
          aria-expanded={true}
          aria-activedescendant={current >= 0 ? "match-" + current : undefined}
          aria-controls="matches"
          value={query}
          onChange={(e) => {
            set(e.target.value);
            focus(0);
          }}
          onKeyDown={(e) => {
            if (!items.length) return;
            if (e.key === "Enter") open(items[current].id);
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              focus((current + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
            }
          }}
        />
      </label>
      <div id="matches" className="matches" role="listbox" aria-label={tr("Resultados", "Results")}>
        {items.map((e, i) => (
          <button
            role="option"
            id={"match-" + i}
            aria-selected={current === i}
            key={e.id}
            onPointerMove={() => focus(i)}
            onClick={() => open(e.id)}
          >
            <Art item={e} size={25} />
            {e.name}
          </button>
        ))}
        {!items.length && <p>{tr("Nenhum resultado.", "No results.")}</p>}
      </div>
      <button onClick={plain}>
        <LayoutList size={17} />
        {tr("Ver portfólio em lista", "Read as a list")}
      </button>
    </div>
  );
}
export function Panel({ fs, open, wins, active, menu, show, task, toggle, reset, plain }: PanelProps) {
  const { tr, lang } = fs;
  const [now, setTime] = useState<Date | null>(null);
  const [online, connect] = useState(true);
  useEffect(() => {
    const update = () => {
      setTime(new Date());
      connect(navigator.onLine);
    };
    update();
    const id = setInterval(update, 10000);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      clearInterval(id);
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  const switchMenu = (next: Menu) => () => show(menu === next ? null : next);
  const taskList = [...wins]
    .sort((a, b) => a.slot - b.slot || a.id.localeCompare(b.id))
    .map((w) => {
      const entry = fs.get(w.navigation ? w.navigation.list[w.navigation.at] : w.id);
      return (
        <button
          key={w.id}
          className="task"
          aria-pressed={active === w.id}
          title={entry.name}
          onClick={() => {
            task(w.id);
            show(null);
          }}
        >
          <Art item={entry} size={19} />
          <span>{entry.name}</span>
        </button>
      );
    });
  return (
    <header className="panel" onPointerDown={(e) => e.stopPropagation()}>
      <button className="start" aria-expanded={menu === "apps"} onClick={switchMenu("apps")}>
        <Image unoptimized width="28" height="28" src="/dragon.png" alt="" />
        <span>{tr("Aplicativos", "Applications")}</span>
        <ChevronDown size={13} />
      </button>
      <button className="places" aria-expanded={menu === "places"} onClick={switchMenu("places")}>
        {tr("Locais", "Places")}
      </button>
      <i className="divider" />
      <button className="show-desktop" onClick={toggle} title={tr("Mostrar área de trabalho", "Show desktop")}>
        <Monitor size={17} />
      </button>
      <div className="tasks">{taskList}</div>
      <button className="task-mobile" title={tr("Janelas", "Windows")} onClick={switchMenu("windows")}>
        <span>{wins.length}</span>
      </button>
      <div className="tray">
        <button
          className="search-apps"
          title={tr("Buscar (Ctrl + K)", "Search (Ctrl + K)")}
          onClick={switchMenu("apps")}
        >
          <Search size={17} />
        </button>
        <button className="lang" title={tr("Idioma", "Language")} onClick={switchMenu("lang")}>
          {lang.toUpperCase()}
        </button>
        <button className="network" title={tr("Conexão", "Network")} onClick={switchMenu("network")}>
          {online ? <Wifi size={17} /> : <WifiOff size={17} />}
        </button>
        <button className="clock" onClick={switchMenu("clock")} title={tr("Calendário", "Calendar")}>
          <span>
            {now?.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, "")}
          </span>
          <b>{now?.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) ?? "--:--"}</b>
        </button>
        <i className="divider" />
        <button title={tr("Sessão", "Session")} onClick={switchMenu("session")}>
          <Power size={17} />
        </button>
      </div>
      {menu && (
        <div className={"pop " + menu}>
          {menu === "apps" && <Launcher fs={fs} open={open} plain={plain} />}
          {menu === "places" &&
            [...folders, "bin"].map((id) => (
              <button key={id} onClick={() => open(id)}>
                <Art item={fs.get(id)} size={22} />
                {fs.get(id).name}
              </button>
            ))}
          {menu === "session" && (
            <>
              <button onClick={plain}>
                <LayoutList />
                {tr("Ver portfólio em lista", "Read as a list")}
              </button>
              <button onClick={() => open("guide")}>
                <CircleHelp />
                {tr("Ajuda", "Help")}
              </button>
              <button onClick={() => open("settings")}>
                <Settings />
                {tr("Configurações", "Settings")}
              </button>
              <button onClick={reset}>
                <RotateCcw />
                {tr("Reiniciar sessão", "Restart session")}
              </button>
            </>
          )}
          {menu === "lang" &&
            (["pt", "en"] as const).map((l) => (
              <button
                key={l}
                lang={l}
                onClick={() => {
                  setLang(l);
                  show(null);
                }}
              >
                {l === "pt" ? "Português" : "English"} {lang === l && <Check size={15} />}
              </button>
            ))}
          {menu === "network" && (
            <>
              <strong>
                {online ? tr("Navegador online", "Browser online") : tr("Navegador offline", "Browser offline")}
              </strong>
              <button onClick={() => open("browser")}>
                <Art item={fs.get("browser")} size={24} />
                {tr("Abrir favoritos", "Open bookmarks")}
              </button>
            </>
          )}
          {menu === "clock" && now && <Calendar now={now} fs={fs} />}
          {menu === "windows" && (wins.length ? taskList : <button onClick={() => open("terminal")}>Terminal</button>)}
        </div>
      )}
    </header>
  );
}

export function Dock({ fs, open, wins, task }: Pick<PanelProps, "fs" | "open" | "wins" | "task">) {
  const { tr } = fs;
  const shortcut = (id: string) => (
    <button
      key={id}
      data-title={fs.get(id).name}
      aria-label={fs.get(id).name}
      data-running={wins.some((w) => w.id === id)}
      onClick={() => task(id)}
    >
      <Art size={45} item={fs.get(id)} />
    </button>
  );
  return (
    <nav className="dock" aria-label={tr("Atalhos", "Shortcuts")}>
      {["home", "terminal", "about", "browser"].map(shortcut)}
      <i className="divider" />
      {(["github", "linkedin"] as const).map((id) => (
        <a
          key={id}
          className={id}
          href={profile.contact[id]}
          target="_blank"
          rel="noreferrer"
          aria-label={id === "github" ? "GitHub" : "LinkedIn"}
          data-title={id === "github" ? "GitHub" : "LinkedIn"}
        >
          <Icon name={id} size={40} />
        </a>
      ))}
      <i className="divider" />
      <button
        data-title={fs.get("settings").name}
        aria-label={fs.get("settings").name}
        onClick={() => open("settings")}
      >
        <Art item={fs.get("settings")} size={45} />
      </button>
    </nav>
  );
}
