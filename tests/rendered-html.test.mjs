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
  assert.match(html, /data-window="terminal"/);
  assert.match(html, /<h1>Arthur Gonçalves<\/h1>/);
  assert.match(html, /fastfetch/);
  assert.match(html, /Sobre mim\.txt/);
  assert.match(html, /<img[^>]+dragon\.webp/);
  assert.doesNotMatch(html, /<canvas|NeuralScene|horizon\.webp/);
});

test("the no-script reading view exposes projects, contacts, resume and research sources", async () => {
  const html = (await initialHTML()).match(/<article class="plain">[\s\S]*?<\/article>/)?.[0];
  assert.ok(html);
  for (const project of ["ksc-receiver", "inoichi", "recon-automation", "web-attack-detection", "openrmf"]) {
    assert.ok(html.includes('id="list-' + project + '"'), project);
  }
  assert.match(html, /download="Currículo\.txt"/);
  assert.match(html, /href="https:\/\/github.com\/Arthurzineo\/inoichi"/);
  assert.match(html, /href="https:\/\/www.linkedin.com\/in\/arthur-goncalves-security"/);
  assert.match(html, /figure_lodo_RAW\.csv/);
  assert.match(html, /figure_lodo_CANONICALIZED\.csv/);
  assert.match(html, /CompTIA SecAI\+/);
  assert.match(html, /Universidade de Caxias do Sul/);
});
