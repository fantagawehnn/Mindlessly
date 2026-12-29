import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const html = readFileSync(join(root, "index.html"), "utf8");
const sw = readFileSync(join(root, "sw.js"), "utf8");
const api = readFileSync(join(root, "api", "ai.js"), "utf8");
const localAI = readFileSync(join(root, "local-ai", "server.js"), "utf8");
const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));

function mainInlineScript(source) {
  const start = source.lastIndexOf("<script>");
  assert.notEqual(start, -1, "main inline script must exist");
  const contentStart = start + "<script>".length;
  const end = source.indexOf("</script>", contentStart);
  assert.notEqual(end, -1, "main inline script must be closed");
  return source.slice(contentStart, end);
}

test("main application JavaScript parses", () => {
  assert.doesNotThrow(() => new Function(mainInlineScript(html)));
});

test("service worker JavaScript parses", () => {
  assert.doesNotThrow(() => new Function(sw));
});

test("PWA manifest is valid and scoped to the app directory", () => {
  assert.equal(manifest.name, "Mindlessly");
  assert.equal(manifest.start_url, "./index.html");
  assert.equal(manifest.scope, "./");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
});

test("all locally referenced library assets exist", () => {
  const refs = new Set();
  for (const match of html.matchAll(/(?:src|href)=["'](lib\/[^"']+)["']/g)) refs.add(match[1]);
  for (const match of html.matchAll(/url\(["']?(lib\/[^'")]+)["']?\)/g)) refs.add(match[1]);
  refs.add("lib/pdf.min.mjs");
  refs.add("lib/pdf.worker.min.mjs");
  assert.ok(html.includes("from './lib/pdf.min.mjs'"));
  assert.ok(html.includes("workerSrc='lib/pdf.worker.min.mjs'"));
  assert.ok(refs.size > 0, "expected local library references");
  for (const ref of refs) assert.ok(existsSync(join(root, ref)), `Missing local asset: ${ref}`);
});

test("offline persistence and backup entry points remain present", () => {
  assert.match(html, /indexedDB\.open\(['"]mindlessly['"]/);
  assert.match(html, /id="imp"/);
  assert.ok(html.includes("btn('exp'"));
  assert.match(sw, /addAll\(F\)/);
  assert.match(sw, /lib\/pdf\.min\.mjs/);
  assert.match(sw, /lib\/jszip\.min\.js/);
});

test("learning areas and Czech mixed practice remain wired", () => {
  assert.match(html, /views\.Studium/);
  assert.match(html, /views\.Wissen/);
  assert.match(html, /data-czmix-start/);
  assert.match(html, /data-czgcard/);
});

test("backup restore includes personal learning areas and OCR is connected", () => {
  assert.match(html, /S\.czCustom=both/);
  assert.match(html, /S\.knowledge=\{/);
  assert.match(html, /S\.czGrammar=\{/);
  assert.match(html, /fetch\('ocr\?lang=deu&psm=11'/);
  assert.match(html, /Import fehlgeschlagen:/);
});

test("book search endpoint parses and does not run paid cloud generation", () => {
  assert.doesNotThrow(() => new Function(api));
  assert.match(api, /book-search/);
  assert.doesNotMatch(api, /ai-gateway\\.vercel\\.sh|AI_GATEWAY_API_KEY|VERCEL_OIDC_TOKEN/);
  assert.match(api, /Diese Funktion wird nicht über die Cloud ausgeführt/);
  assert.doesNotMatch(html, /AI_GATEWAY_API_KEY|VERCEL_OIDC_TOKEN/);
});

test("optional local Ollama bridge parses and exposes authenticated generation", () => {
  assert.doesNotThrow(() => new Function(localAI));
  assert.match(localAI, /MINDLESSLY_AI_TOKEN/);
  assert.match(localAI, /generate-book/);
  assert.match(localAI, /generate-feed/);
  assert.match(localAI, /OLLAMA_URL/);
  assert.ok(localAI.includes("process.env.HOST || '127.0.0.1'"));
  assert.match(html, /mindlessly-ai-bridge/);
  assert.match(html, /localAIRequest/);
  assert.match(html, /ai-config/);
  assert.match(html, /ai-test/);
});

test("book search and long-form AI cards are connected to the UI", () => {
  assert.match(html, /bookSearchForm/);
  assert.match(html, /data-book-add/);
  assert.match(html, /generate-book/);
  assert.match(html, /googleId/);
  assert.match(html, /cloudRequest\('generate-feed'/);
});
