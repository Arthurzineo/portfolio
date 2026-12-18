import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

async function renderHome() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("renders development preview metadata", async () => {
  assert.match(await renderHome(), developmentPreviewMeta);
});

async function initialHTML() {
  return (await renderHome()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

test("the desktop and its shortcuts are present in the initial HTML", async () => {
  const html = await initialHTML();
  for (const id of ["about", "projects", "research", "experience", "certifications", "contact", "bin"]) {
    assert.ok(html.includes('data-icon="' + id + '"'), id);
  }
  assert.match(html, /class="desktop peak"/);
  assert.match(html, /data-window="terminal"/);
  assert.match(html, /<h1>Arthur Gonçalves<\/h1>/);
  assert.match(html, /fastfetch/);
  assert.match(html, /Sobre mim\.txt/);
  assert.doesNotMatch(html, /<img[^>]+dragon\.webp/);
  assert.doesNotMatch(html, /<canvas|NeuralScene|horizon\.webp/);
});

test("fastfetch has selectable ASCII dragons for wide and narrow terminals", async () => {
  const html = await initialHTML();
  const dragon = html.match(/<pre class="ascii-dragon" aria-hidden="true">([\s\S]*?)<\/pre>/)?.[1];
  assert.ok(dragon);
  for (const [variant, height, width] of [
    ["full", 20, 33],
    ["compact", 8, 15],
  ]) {
    const start = dragon.split('<span class="' + variant + '">')[1];
    const art = start
      .split('<span class="compact">')[0]
      .replace(/<[^>]+>/g, "")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">");
    const rows = art.split("\n");
    assert.equal(rows.length, height);
    assert.equal(Math.max(...rows.map((row) => row.length)), width);
    assert.match(art, /^[\x20-\x7e\n]+$/);
    assert.match(art, /01/);
    assert.match(art, /@.*@/);
  }
});

test("the no-script reading view exposes projects, contacts, resume and research sources", async () => {
  const html = (await initialHTML()).match(/<article class="plain">[\s\S]*?<\/article>/)?.[0];
  assert.ok(html);
  for (const project of ["megazord", "scribrief", "endpoint-receiver", "inoichi", "web-attack-detection", "openrmf"]) {
    assert.ok(html.includes('id="list-' + project + '"'), project);
  }
  assert.match(html, /download="Currículo\.txt"/);
  const inventory = html.match(/<section id="list-inoichi">[\s\S]*?<\/section>/)?.[0];
  assert.ok(inventory);
  assert.match(inventory, /INOICHI v3 é o módulo de inventário do Megazord/);
  assert.doesNotMatch(inventory, /github\.com/i);
  assert.match(html, /href="https:\/\/www.linkedin.com\/in\/arthur-goncalves-security"/);
  assert.match(html, /figure_lodo_RAW\.csv/);
  assert.match(html, /figure_lodo_CANONICALIZED\.csv/);
  assert.match(html, /CompTIA SecAI\+/);
  assert.match(html, /Universidade de Caxias do Sul/);
});

test("reading view distinguishes courses, completed credentials and the SecurityX study goal", async () => {
  const html = await initialHTML();
  const lists = Array.from(html.matchAll(/<ul class="reading-credentials">([\s\S]*?)<\/ul>/g), (m) => m[1]);
  assert.equal(lists.length, 2);
  const [certifications, courses] = lists;
  assert.equal((certifications.match(/<li>/g) ?? []).length, 6);
  assert.equal((courses.match(/<li>/g) ?? []).length, 11);
  assert.match(certifications, /CompTIA SecurityX<\/strong><div>CompTIA · Em preparação/);
  assert.match(certifications, /23 de fevereiro de 2026/);
  assert.match(courses, /Web Attack Detection and Analysis/);
  assert.match(courses, /courses\.edx\.org\/certificates\//);
  assert.match(courses, /alura-trilha\.png/);
  assert.match(courses, /cursos\.alura\.com\.br\/degree\/certificate\//);
  assert.match(courses, /4 de março de 2025.*?desec-evasao\.jpg/);
  assert.match(courses, /29 de agosto de 2023.*?desec-intro\.jpg/);
  assert.equal((lists.join("").match(/Ver comprovante/g) ?? []).length, 14);
  assert.match(certifications, /13 de julho de 2026.*?secai\.jpg/);
  assert.match(certifications, /6 de agosto de 2025.*?811 de 900.*?cysa\.jpg/);
  assert.match(certifications, /12 de março de 2025.*?security\.jpg/);
  assert.match(courses, /12 de março de 2026.*?letsdefend\.jpg/);
  assert.match(courses, /Cyber Academy 2024.*?11 de outubro de 2024.*?40 horas.*?febraban\.jpg/);
  assert.match(courses, /31 de dezembro de 2023.*?google-cybersecurity\.jpg/);
  assert.match(courses, /17 de abril de 2023.*?nginx\.jpg/);
  assert.match(courses, /Google Workspace Administrator.*?26 de outubro de 2021.*?google-workspace\.jpg/);
  assert.equal((courses.match(/www\.coursera\.org\/account\/accomplishments\//g) ?? []).length, 2);
  assert.match(courses, /cursos\.alura\.com\.br\/certificate\/arthur-mariante134\/nginx-/);
  const link = html.match(/href="data:text\/plain[^"]+"/)?.[0];
  assert.ok(link);
  const resume = decodeURIComponent(link);
  assert.match(resume, /LetsDefend/);
  assert.match(resume, /Endpoint Receiver/);
  assert.match(resume, /INOICHI v3/);
  assert.doesNotMatch(resume, /github\.com\/[^/\s]+\/inoichi/i);
  assert.doesNotMatch(resume, /CompTIA SecurityX/);
});

test("the portfolio shows the lab screenshots and context in the relevant sections", async () => {
  const html = await initialHTML();
  assert.doesNotMatch(html, /Publicações selecionadas|Selected posts|#publicacoes/i);
  for (const project of ["megazord", "scribrief"]) {
    const section = html.split('id="list-' + project + '"')[1].split("</section>")[0];
    const links = Array.from(section.matchAll(/href="(\/projects\/[^"]+\.png)"/g), (m) => m[1]);
    assert.equal(links.length, 12);
    assert.equal(new Set(links).size, 12);
    assert.equal((section.match(/<details/g) ?? []).length, 4);
  }
  assert.match(html, /Demonstração com dados fictícios/);
  assert.match(html, /desec-smart-recon\.png/);
  assert.doesNotMatch(html, /recon(?:-| |%20)automation/i);
  assert.match(html, /site_cooking/);
  assert.match(html, /111 das 240/);
  assert.match(html, /sete bases/i);
  assert.match(html, /0,894/);
  assert.match(html, /Analista de Cibersegurança e Infraestrutura Júnior/);
  assert.match(html, /dez\/2026 — presente/);
  assert.match(html, /set\/2025 — dez\/2026/);
  assert.doesNotMatch(html, /set\/2025 — presente/);
  assert.match(html, /OpenSearch/);
  assert.match(html, /14h06 UTC/);
  assert.match(html, /15 segundos de sobreposição/);
  assert.match(html, /808 em 900/);
  assert.match(html, /nove dias/);
  assert.match(html, /Syslog/);
  assert.match(html, /Scribrief-OSS/);
});
