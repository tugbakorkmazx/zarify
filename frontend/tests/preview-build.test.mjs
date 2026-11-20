import assert from "node:assert/strict";
import test from "node:test";
import { previewBuildOverrides } from "../preview-build.ts";
test("only the approved Preview branch receives public showcase overrides", () => {
  const env = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "codex/showcase-preview", VERCEL_URL: "sample-preview.vercel.app", ZARIFY_MODE: "app", NEXT_PUBLIC_API_URL: "sensitive-sentinel" };
  const result = previewBuildOverrides(env);
  assert.deepEqual(result, { ZARIFY_MODE: "showcase", NEXT_PUBLIC_API_URL: "", NEXT_PUBLIC_SITE_URL: "https://sample-preview.vercel.app" });
  assert.equal(env.NEXT_PUBLIC_API_URL, "sensitive-sentinel");
});
test("Production on the Preview-only branch is rejected, never reconfigured", () => {
  assert.throws(() => previewBuildOverrides({ VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "codex/showcase-preview" }), /Preview-only/);
});
test("main, feature branches and local environments are not overridden", () => {
  for (const env of [{ VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "main" }, { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "feature/event-types" }, { VERCEL_GIT_COMMIT_REF: "codex/showcase-preview" }, {}]) assert.deepEqual(previewBuildOverrides(env), {});
});
