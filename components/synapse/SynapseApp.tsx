"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  isNodeId,
  itemById,
  nodeOf,
  nodes,
  visualStates,
  type ItemId,
  type NodeId,
  type Selection,
} from "@/content/graph";
import type { AreaId, Lang, Project } from "@/content/portfolio";
import { areaLabel, ui } from "@/content/ui";
import {
  hasWebGL,
  select,
  setMode,
  useCompact,
  useLang,
  useMode,
  useReducedMotion,
  useSelection,
  useWebGL,
} from "@/lib/stores";
import { FocusMode } from "./focus/FocusMode";
import { CommandPalette } from "./os/CommandPalette";
import { Lightbox } from "./os/Lightbox";
import { TopBar } from "./os/TopBar";
import type { OpenImage } from "./content/blocks";

const NeuralScene = lazy(() => import("./neural/NeuralScene"));
const WorkspacePanel = lazy(() => import("./os/WorkspacePanel").then((m) => ({ default: m.WorkspacePanel })));

function anchor(target: Selection) {
  const sections: Partial<Record<Selection, string>> = {
    about: "experiencia",
    core: "inicio",
    projects: "projetos",
    experience: "experiencia",
    certifications: "certificacoes",
    research: "pesquisa",
    education: "formacao",
    courses: "cursos",
    security: "projetos",
    ai: "pesquisa",
    "ai-security": "openrmf",
    infrastructure: "inoichi",
  };
  return sections[target] ?? target;
}

function visitSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  if (location.hash !== "#" + id) location.hash = id;
  target.scrollIntoView({ block: "start" });
  (target.querySelector("summary") ?? target).focus({ preventScroll: true });
}

function MapView({ lang, onOpenImage }: { lang: Lang; onOpenImage: OpenImage }) {
  const selection = useSelection();
  const reduced = useReducedMotion();
  const compact = useCompact();
  const labels = useRef(new Map<NodeId, HTMLElement>());
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const { nodeState } = visualStates(selection, hovered);
  const t = ui[lang];
  const panelOpen = selection !== "core";
  const pick = (id: NodeId) => select(id === "core" ? "about" : id);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [selection]);
  return (
    <main
      className="stage"
      id="stage"
      tabIndex={-1}
      data-panel={panelOpen}
      data-hover={hovered !== null}
      aria-label={t.sceneLabel}
    >
      <div className="stage-canvas">
        <Suspense
          fallback={
            <p className="loading-map" role="status">
              {t.loadingMap}
            </p>
          }
        >
          <NeuralScene
            selection={selection}
            hovered={hovered}
            onHover={setHovered}
            onSelect={pick}
            reduced={reduced}
            compact={compact}
            shift={!compact && panelOpen ? 0.15 : 0}
            lift={0}
            labels={labels}
          />
        </Suspense>
        <nav className="labels" aria-label={t.areasNav}>
          {nodes.map((node) => (
            <button
              key={node.id}
              ref={(el) => {
                if (el) labels.current.set(node.id, el);
                else labels.current.delete(node.id);
              }}
              data-kind={node.kind}
              data-state={nodeState[node.id]}
              aria-current={nodeOf(selection) === node.id && panelOpen ? "true" : undefined}
              onClick={() => pick(node.id)}
              onPointerEnter={() => setHovered(node.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(node.id)}
              onBlur={() => setHovered(null)}
            >
              {node.kind === "core"
                ? t.about
                : node.kind === "item"
                  ? itemById[node.id as ItemId].title[lang]
                  : node.kind === "area"
                    ? areaLabel(node.id as AreaId, t)
                    : node.label}
            </button>
          ))}
        </nav>
        <p className="gesture-hint">{compact ? t.gestureHint : t.gestures}</p>
      </div>
      <nav className="area-list" aria-label={t.areasNav} hidden={panelOpen}>
        {nodes
          .filter((n) => n.kind === "area")
          .map((n) => (
            <button key={n.id} onClick={() => select(n.id)}>
              {areaLabel(n.id as AreaId, t)}
            </button>
          ))}
      </nav>
      {panelOpen && (
        <Suspense fallback={null}>
          <WorkspacePanel selection={selection} lang={lang} t={t} onSelect={select} onOpenImage={onOpenImage} />
        </Suspense>
      )}
    </main>
  );
}

export default function SynapseApp() {
  const mode = useMode();
  const lang = useLang();
  const webgl = useWebGL();
  const t = ui[lang];
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);
  const openImage: OpenImage = (project, index) => setLightbox({ project, index });

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !lightbox) {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (e.key === "Escape" && !document.querySelector("dialog[open]") && mode === "neural") {
        if (location.hash === "#/core") setMode("focus");
        else select("core");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, lightbox]);

  useEffect(() => {
    if (mode !== "focus") return;
    function follow() {
      const hash = location.hash.slice(1);
      const dest = hash.slice(1);
      // Preserve old map links on browsers without WebGL.
      if (hash.startsWith("/") && !hasWebGL() && (isNodeId(dest) || dest === "about")) {
        visitSection(anchor(dest));
      } else if (!hash.startsWith("/") && hash) {
        const target = document.getElementById(hash);
        if (target instanceof HTMLDetailsElement) target.open = true;
        target?.scrollIntoView();
      }
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [mode, webgl]);

  return (
    <>
      <a
        className="skip"
        href={mode === "neural" ? "#stage" : "#content"}
        onClick={(e) => {
          if (mode === "neural") {
            e.preventDefault();
            document.getElementById("stage")?.focus();
          }
        }}
      >
        {t.skip}
      </a>
      <TopBar lang={lang} t={t} mode={mode} onSearch={() => setPaletteOpen(true)} />
      {mode === "neural" ? (
        <MapView lang={lang} onOpenImage={openImage} />
      ) : (
        <FocusMode lang={lang} t={t} webgl={webgl} onOpenImage={openImage} />
      )}
      {paletteOpen && (
        <CommandPalette
          lang={lang}
          t={t}
          mode={mode}
          canNeural={webgl}
          onMode={setMode}
          onGo={(target) => (mode === "neural" ? select(target) : visitSection(anchor(target)))}
          onClose={() => setPaletteOpen(false)}
        />
      )}
      {lightbox && (
        <Lightbox
          project={lightbox.project}
          start={lightbox.index}
          lang={lang}
          t={t}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
