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

test("the complete portfolio is available before hydration without loading WebGL", async () => {
  const html = (await renderHome()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  for (const id of ["inicio", "projetos", "pesquisa", "experiencia", "certificacoes", "contato"]) {
    assert.ok(html.includes('id="' + id + '"'), id);
    assert.ok(html.includes('href="#' + id + '"'), id);
  }
  for (const project of ["ksc-receiver", "inoichi", "recon-automation", "web-attack-detection", "openrmf"]) {
    assert.ok(html.includes('id="' + project + '"'), project);
  }
  assert.doesNotMatch(html, /<canvas|<link[^>]+NeuralScene/);
  assert.match(html, /href="https:\/\/github.com\/Arthurzineo\/inoichi"/);
  assert.match(html, /figure_lodo_RAW\.csv/);
  assert.match(html, /figure_lodo_CANONICALIZED\.csv/);
  assert.match(html, /CompTIA SecAI\+/);
  assert.match(html, /<img[^>]+horizon\.webp/);
});
