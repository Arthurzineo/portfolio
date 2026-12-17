import {
  Activity,
  AudioLines,
  Workflow,
  GraduationCap,
  Images,
  Network,
  Radar,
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
  "recon-automation": Radar,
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
          folder: ["#65ceff", "#2481f6", "#145dc9"],
          tab: ["#348aff", "#0756b1", "#063b8d"],
          paper: ["white", "#deedff", "#b6d5fb"],
          dark: ["#35445e", "#132039", "#0a1324"],
          mail: ["#92e5ff", "#4ea1fc", "#2170da"],
          sky: ["#a0eaff", "#2d9bfd", "#143fbb"],
          steel: ["#f4fbff", "#abc3e1", "#7288a8"],
          ocean: ["#47c9ff", "#3a99ff", "#2c6bcc"],
        }).map(([id, c]) => (
          <linearGradient key={id} id={"paint-" + id} x1="0" x2="0.15" y1="0" y2="1">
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
          <path
            fill={gradient("tab")}
            stroke="#74c7ff"
            strokeWidth=".8"
            d="M3 14q0-5 5-5h16q3 0 5 3l4 4h23q5 0 5 5v29q0 5-5 5H8q-5 0-5-5z"
          />
          <path d="M7 24v-5h50v5" fill="#e0f5ff" />
          <path
            d="M2 25q0-4 5-4h50q5 0 5 4l-2 25q-.3 5-5 5H9q-4.7 0-5-5z"
            fill={gradient("folder")}
            stroke="#69c4ff"
            strokeWidth=".75"
          />
          <path d="M3 26q0-4 4-4h50q4 0 4 4" fill="none" stroke="#b9eaff" strokeWidth="1.2" />
          <Symbol x="20" y="26" width="24" height="24" color="#d8f6ff" opacity=".96" strokeWidth="2" />
        </>
      ) : k === "text" || k === "chart" || k === "sheet" ? (
        <>
          <path
            d="M15 4h24l13 13v39q0 4-4 4H15q-4 0-4-4V8q0-4 4-4"
            fill={gradient("paper")}
            stroke="#ffffff"
            strokeWidth="1.1"
          />
          <path d="M38 4v11q0 4 4 4h10" fill="#82baf2" />
          {k === "text" ? (
            <g stroke="#397bc6" strokeLinecap="round" strokeWidth="2.6">
              <path d="M20 25h22M20 32h24M20 39h24M20 46h14" />
            </g>
          ) : (
            <Symbol width="28" height="28" x="18" y="24" color="#1861b9" />
          )}
        </>
      ) : k === "contact" ? (
        <>
          <rect x="3" y="14" width="58" height="39" rx="6" fill={gradient("mail")} stroke="#b9ecff" />
          <path d="M5 50 28 29Q32 25 36 29l23 21Q58 53 54 53H9Q6 53 5 50" fill="#98ccff" />
          <path d="M4 18q1-4 5-4h46q4 0 5 4L35 37q-3 2-6 0" fill={gradient("paper")} stroke="#fff" />
        </>
      ) : k === "terminal" ? (
        <>
          <rect x="3" y="7" width="58" height="50" rx="8" fill={gradient("steel")} />
          <rect x="5" y="10" width="54" height="44" rx="6" fill={gradient("dark")} />
          <path
            d="m17 23 9 9-9 9m14 0h13"
            fill="none"
            stroke="#d7f4ff"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : k === "browser" ? (
        <>
          <circle cx="32" cy="32" r="28" fill={gradient("sky")} stroke="#b0e6ff" />
          <g stroke="#eefaff" fill="none" strokeWidth="2.2">
            <ellipse cx="32" cy="32" rx="13" ry="27" />
            <path d="M5 32h54M10 16q22 11 44 0M10 48q22-11 44 0" />
          </g>
          <path d="M33 5A27 27 0 0 0 8 41Q12 17 33 5" fill="white" opacity=".33" />
        </>
      ) : k === "bin" ? (
        <>
          <path d="M11 17h42l-5 37q-1 5-6 5H22q-5 0-6-5z" fill={gradient("steel")} stroke="#edf8ff" />
          <path d="M22 24l2 27m8-27v27m10-27-2 27" stroke="#526d96" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M10 16Q10 10 16 10h32q6 0 6 6zm14-6V6h16v4" fill="#dceaff" stroke="#ecf8ff" strokeWidth="2" />
        </>
      ) : k === "settings" ? (
        <>
          <Settings x="2" y="2" width="60" height="60" fill={gradient("steel")} color="#d9eaff" strokeWidth=".6" />
          <circle cx="32" cy="32" r="12" fill={gradient("dark")} />
          <circle cx="32" cy="32" r="7" fill={gradient("sky")} />
        </>
      ) : k === "photo" ? (
        <>
          <rect x="5" y="7" width="54" height="50" rx="5" fill={gradient("paper")} />
          <rect x="9" y="11" width="46" height="40" rx="3" fill={gradient("sky")} />
          <path d="m9 46 12-17 7 9 10-15 17 23v5H9" fill="#1443a0" />
          <circle cx="20" cy="21" r="5" fill="#f4ffff" />
        </>
      ) : (
        <>
          <rect
            x="5"
            y="5"
            width="54"
            height="54"
            rx="14"
            fill={gradient(k === "project" ? "dark" : "ocean")}
            stroke="#9ed9ff"
          />
          <Symbol x="14" y="14" width="36" height="36" color="#ecf8ff" strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}
