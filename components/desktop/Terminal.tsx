import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Entry, Files, Open } from "./catalog";

type Line = { command: string; prompt: string; result?: string; list?: Entry[]; fetch?: boolean };

function Prompt({ path }: { path: string }) {
  return (
    <>
      <b className="host">arthur@portfolio</b>
      <span>:</span>
      <b className="path">{path}</b>
      <span className="dollar">$ </span>
    </>
  );
}
function Fetch({ fs }: { fs: Files }) {
  const { tr } = fs;
  return (
    <div className="fetch">
      <Image unoptimized className="dragon" src="/dragon.webp" alt="" width="186" height="186" fetchPriority="high" />
      <div className="spec">
        <h1>Arthur Gonçalves</h1>
        <div className="rule" aria-hidden="true">
          ──────────────────────────────
        </div>
        <dl>
          {[
            [tr("Área", "Focus"), "Security Engineering"],
            [tr("Pesquisa", "Research"), "AI Security"],
            ["Stack", "Python, Go, Wazuh, OpenSearch"],
            [tr("Local", "Based in"), "Caxias do Sul, BR"],
          ].map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="colors" aria-hidden="true">
          {["#22408a", "#235dca", "#278cf4", "#36b9fa", "#62dafa", "#92e5ff", "#c0ecff", "#e7f8ff"].map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </div>
      </div>
    </div>
  );
}
export function Terminal({ fs, open, close, active }: { active: boolean; fs: Files; open: Open; close: () => void }) {
  const { tr } = fs;
  const [history, setHistory] = useState<Line[]>([]);
  const [showStart, setShowStart] = useState(true);
  const [cwd, setCwd] = useState("home");
  const [input, setInput] = useState("");
  const [index, setIndex] = useState(0);
  const field = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active && window.matchMedia("(pointer:fine)").matches) field.current?.focus({ preventScroll: true });
  }, [active]);
  const path = fs.path(cwd);
  function run(command: string) {
    const line: Line = { prompt: path, command };
    setInput("");
    setIndex(0);
    const [op, ...parts] = command.trim().split(/\s+/);
    const arg = parts.join(" ").replace(/["']/g, "").replace(/^~?\//, "").replace(/\/$/, "");
    const target = fs.find(arg.split("/").at(-1) ?? "");
    const missing = tr("Arquivo ou pasta não encontrado. Use ls.", "No such file or directory. Try ls.");
    function tree(id: string, indent = ""): string[] {
      return fs
        .children(id)
        .flatMap((e) => [
          indent + e.name + (e.kind === "folder" ? "/" : ""),
          ...(e.kind === "folder" ? tree(e.id, indent + "  ") : []),
        ]);
    }
    switch (op.toLowerCase()) {
      case "":
        break;
      case "help":
      case "ajuda":
        line.result = tr(
          "ls             lista arquivos e pastas\ncd Projetos    muda de pasta (cd .. para voltar)\ncat Sobre mim.txt   lê um arquivo\nopen Projetos  abre uma janela\nwhoami         mostra o perfil\nfastfetch      exibe o resumo\ntree · history · pwd · date · clear · exit",
          "ls             list folders and files\ncd Projects    enter a directory (cd .. to return)\ncat About me.txt    read a file\nopen Projects  open a window\nwhoami         show profile\nfastfetch      show summary\ntree · history · pwd · date · clear · exit",
        );
        break;
      case "whoami":
        line.result = fs.get("about").text;
        break;
      case "pwd":
        line.result = path.replace("~", "/home/arthur");
        break;
      case "date":
        line.result = new Date().toLocaleString(fs.lang);
        break;
      case "history":
        line.result = history.map(({ command }, i) => String(i + 1).padStart(3) + "  " + command).join("\n");
        break;
      case "tree":
        line.result = [path, ...tree(cwd)].join("\n");
        break;
      case "ls":
      case "dir": {
        const dir = arg && arg !== "." && !arg.startsWith("-") ? target : fs.get(cwd);
        if (!dir || dir.kind !== "folder") line.result = missing;
        else line.list = fs.children(dir.id);
        break;
      }
      case "cd":
        if (arg === "..") setCwd(fs.get(cwd).parent ?? "home");
        else if (!arg || arg === "~") setCwd("home");
        else if (target?.kind === "folder") setCwd(target.id);
        else line.result = missing;
        break;
      case "cat":
        line.result = target?.text ?? missing;
        break;
      case "xdg-open":
      case "open":
      case "abrir":
        if (target || arg === ".") open(target?.id ?? cwd);
        else line.result = missing;
        break;
      case "neofetch":
      case "fastfetch":
        line.fetch = true;
        break;
      case "clear":
      case "limpar":
        setShowStart(false);
        setHistory([]);
        return;
      case "exit":
        close();
        return;
      default: {
        const item = fs.find(command);
        if (item) open(item.id);
        else line.result = tr("Comando desconhecido. Digite help.", "Unknown command. Type help.");
      }
    }
    setHistory((h) => [...h.slice(-49), line]);
    requestAnimationFrame(() => {
      if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
    });
  }
  return (
    <div
      className="shell"
      ref={scroll}
      onClick={(e) => {
        if (!(e.target as Element).closest("button") && !window.getSelection()?.toString())
          field.current?.focus({ preventScroll: true });
      }}
    >
      {showStart && (
        <>
          <div className="command">
            <Prompt path="~" />
            fastfetch
          </div>
          <Fetch fs={fs} />
          <p className="hint">
            {tr("Digite ", "Type ")}
            <button onClick={() => run("help")}>help</button>
            {tr(" ou abra as pastas da área de trabalho.", " or open a folder on the desktop.")}
          </p>
        </>
      )}
      {history.map((line, i) => (
        <div className="output" key={i}>
          <div className="command">
            <Prompt path={line.prompt} />
            {line.command}
          </div>
          {line.fetch && <Fetch fs={fs} />}
          {line.result && <pre>{line.result}</pre>}
          {line.list?.map((item) => (
            <button key={item.id} onClick={() => open(item.id)}>
              {item.name}
              {item.kind === "folder" ? "/" : ""}
            </button>
          ))}
        </div>
      ))}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
        className="prompt"
      >
        <label htmlFor="command">
          <Prompt path={path} />
        </label>
        <div className="field" data-empty={!input}>
          <input
            id="command"
            ref={field}
            maxLength={220}
            aria-label={tr("Comando do terminal", "Terminal command")}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab" && !e.shiftKey && input.includes(" ")) {
                const split = input.indexOf(" ") + 1;
                const token = input.slice(split).toLowerCase();
                const match = fs.children(cwd).filter((e) => e.name.toLowerCase().startsWith(token));
                if (match.length === 1 && match[0].name !== input.slice(split)) {
                  e.preventDefault();
                  setInput(input.slice(0, split) + match[0].name);
                }
              } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                const next = Math.max(0, Math.min(history.length, index + (e.key === "ArrowUp" ? 1 : -1)));
                setIndex(next);
                setInput(history[history.length - next]?.command ?? "");
              } else if (e.ctrlKey && e.key === "l") {
                e.preventDefault();
                run("clear");
              } else if (e.ctrlKey && e.key === "c" && !window.getSelection()?.toString()) {
                setInput("");
                setIndex(0);
              }
            }}
          />
        </div>
      </form>
    </div>
  );
}
