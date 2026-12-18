import {
  Activity,
  AudioLines,
  Workflow,
  GraduationCap,
  Images,
  Network,
  ShieldCheck,
  BrainCircuit,
  Award,
  BriefcaseBusiness,
  ChartColumn,
  CircleHelp,
  CodeXml,
  FlaskConical,
  House,
  Image as Photo,
  Settings,
  Table2,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { Entry } from "./catalog";

const symbols: Record<string, LucideIcon> = {
  megazord: Workflow,
  scribrief: AudioLines,
  "endpoint-receiver": Activity,
  inoichi: Network,
  "web-attack-detection": BrainCircuit,
  openrmf: ShieldCheck,
  code: CodeXml,
  work: BriefcaseBusiness,
  badge: Award,
  cap: GraduationCap,
  gallery: Images,
  flask: FlaskConical,
  home: House,
  photo: Photo,
  chart: ChartColumn,
  sheet: Table2,
  project: CodeXml,
  guide: CircleHelp,
  settings: Settings,
};

export function Paint() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        {Object.entries({
          folder: ["#85accb", "#759ec0", "#648aaa"],
          tab: ["#547fa4", "#426884", "#33546e"],
          paper: ["#e6e8e9", "#dbe0e5", "#c3cbd2"],
          dark: ["#232e3b", "#1d2733", "#192330"],
          mail: ["#acbdcb", "#97aaba", "#8196aa"],
          sky: ["#749dbc", "#567fa2", "#406487"],
          steel: ["#bcc7d0", "#98a8b8", "#738498"],
          ocean: ["#527392", "#456987", "#3e5d78"],
        }).map(([id, c]) => (
          <linearGradient key={id} id={"paint-" + id} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor={c[0]} />
            <stop offset=".55" stopColor={c[1]} />
            <stop offset="1" stopColor={c[2]} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}

export function Art({ item, size = 54 }: { item: Entry; size?: number }) {
  const k = item.kind;
  const Symbol = symbols[item.id] ?? symbols[item.symbol ?? k] ?? UserRound;
  const gradient = (id: string) => "url(#paint-" + id + ")";
  return (
    <svg className="art" aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      {k === "folder" ? (
        <>
          <path fill={gradient("tab")} stroke="#29455f" strokeWidth="1.5" d="M3 13q0-3 3-3h17l6 6h28q3 0 3 3v32H3z" />
          <path d="M7 26v-7h49v7" fill="#c6d1d9" stroke="#506e86" />
          <path
            d="M3 22h58l-2 30q0 3-3 3H8q-3 0-3-3z"
            fill={gradient("folder")}
            stroke="#2c4f6a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M5 23.5h54" fill="none" stroke="#a8c5da" />
          <Symbol x="20" y="26" width="24" height="24" color="#274866" strokeWidth="2.1" />
        </>
      ) : k === "text" || k === "chart" || k === "sheet" ? (
        <>
          <path d="M12 4h27l13 13v43H12z" fill={gradient("paper")} stroke="#657889" strokeWidth="1.5" />
          <path d="M39 4v13h13" fill="#a2b3c3" stroke="#657889" strokeLinejoin="round" />
          {k === "text" ? (
            <g stroke="#5e7285" strokeWidth="2.4">
              <path d="M19 23h22M19 29h26M19 35h24M19 41h26M19 47h17" />
            </g>
          ) : (
            <Symbol width="28" height="28" x="18" y="24" color="#466888" />
          )}
        </>
      ) : k === "contact" ? (
        <>
          <rect x="3" y="13" width="58" height="40" rx="2" fill={gradient("mail")} stroke="#435d72" strokeWidth="1.5" />
          <path d="M4 51 32 27l28 24-1 1H5z" fill="#b1bfc9" stroke="#788a99" />
          <path
            d="M4 15q0-1 1-1h54q1 0 1 1L34 36q-2 2-4 0z"
            fill={gradient("paper")}
            stroke="#718799"
            strokeWidth="1.5"
          />
        </>
      ) : k === "terminal" ? (
        <>
          <rect x="3" y="7" width="58" height="50" rx="4" fill={gradient("steel")} stroke="#435467" strokeWidth="1.5" />
          <rect x="6" y="11" width="52" height="42" rx="1" fill={gradient("dark")} />
          <path
            d="m15 20 9 9-9 9m13 2h15"
            fill="none"
            stroke="#cdd8df"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : k === "browser" ? (
        <>
          <circle cx="32" cy="32" r="28" fill={gradient("sky")} stroke="#34516c" strokeWidth="2" />
          <g stroke="#c3d4df" fill="none" strokeWidth="2">
            <ellipse cx="32" cy="32" rx="13" ry="27" />
            <path d="M5 32h54M10 16q22 11 44 0M10 48q22-11 44 0" />
          </g>
        </>
      ) : k === "bin" ? (
        <>
          <path d="M11 17h42l-5 37q-1 5-6 5H22q-5 0-6-5z" fill={gradient("steel")} stroke="#4b6073" strokeWidth="1.5" />
          <path d="M22 24l2 27m8-27v27m10-27-2 27" stroke="#526375" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M10 16Q10 10 16 10h32q6 0 6 6zm14-6V6h16v4" fill="#b2bfcb" stroke="#506274" strokeWidth="1.5" />
        </>
      ) : k === "settings" ? (
        <>
          <Settings x="2" y="2" width="60" height="60" fill={gradient("steel")} color="#526778" strokeWidth=".6" />
          <circle cx="32" cy="32" r="12" fill={gradient("dark")} />
          <circle cx="32" cy="32" r="7" fill={gradient("sky")} />
        </>
      ) : k === "photo" ? (
        <>
          <rect x="5" y="7" width="54" height="50" rx="5" fill={gradient("paper")} />
          <rect x="9" y="11" width="46" height="40" rx="3" fill={gradient("sky")} />
          <path d="m9 46 12-17 7 9 10-15 17 23v5H9" fill="#36526d" />
          <circle cx="20" cy="21" r="5" fill="#d3dce3" />
        </>
      ) : (
        <>
          <rect
            x="5"
            y="5"
            width="54"
            height="54"
            rx="6"
            fill={gradient(k === "project" ? "dark" : "ocean")}
            stroke="#748ba0"
            strokeWidth="1.5"
          />
          <Symbol x="14" y="14" width="36" height="36" color="#d0dce6" strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}
