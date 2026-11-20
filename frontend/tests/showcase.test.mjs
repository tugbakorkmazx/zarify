import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { resolveSiteMode } from "../src/lib/siteMode.ts";
const policySource = (await readFile(new URL("../src/lib/showcaseAccess.ts", import.meta.url), "utf8"))
  .replace('"./templates"', JSON.stringify(new URL("../src/lib/templates.ts", import.meta.url).href));
const compiled = ts.transpileModule(policySource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { showcasePathAllowed } = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));
test("only an explicit app setting opens application mode", () => {
  for (const v of [undefined, "", "APP", "invalid", " app ", "showcase"]) assert.equal(resolveSiteMode(v), "showcase");
  assert.equal(resolveSiteMode("app"), "app");
});
test("catalogue, sample previews and their assets remain allowed", () => {
  for (const p of ["/", "/sablonlar", "/sablonlar/kategori/dugun", "/sablonlar/kategori/nisan", "/sablonlar/hikaye-kitabi", "/sablonlar/black-harlequin", "/sablonlar/nikah-tezhibi", "/storybook/cover.png", "/_next/static/chunks/example.js", "/gizlilik"]) assert(showcasePathAllowed(p), p);
});
test("private routes, unknown routes and disguised paths fail closed", () => {
  for (const p of ["/giris", "/kayit", "/yonetim", "/mfa", "/hesabim", "/davetiye-bilgileri", "/davetiye/demo", "/davetiyem/demo", "/davetiyelerim/id/duzenle", "/api/auth/register", "/api/rsvp", "/orders", "/storybook/../yonetim", "/storybook/%2e%2e/yonetim", "/%67iris", "/sablonlar/unknown", "/_next/data/build/yonetim.json", "/giris.png", "/%ZZ"]) assert.equal(showcasePathAllowed(p), false, p);
});
