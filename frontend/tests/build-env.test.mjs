import assert from "node:assert/strict";
import test from "node:test";
import { buildOriginErrors } from "../build-env.ts";

const origins = {
  ZARIFY_MODE: "app",
  NEXT_PUBLIC_API_URL: "https://api.zarify.com.tr",
  NEXT_PUBLIC_SITE_URL: "https://zarify.vercel.app",
};

test("validates separate deployed HTTPS origins", () => {
  assert.deepEqual(buildOriginErrors({ ...origins, VERCEL_ENV: "production" }), []);
  assert.deepEqual(buildOriginErrors({ ...origins, VERCEL_ENV: "preview" }), []);
});

test("rejects reserved example domains in every build", () => {
  for (const host of ["api-preview.example.com", "example.org.", "api.example", "api.test"]) {
    assert.equal(buildOriginErrors({ ...origins, NEXT_PUBLIC_API_URL: `https://${host}` }).length, 1);
  }
});

test("allows loopback for local and CI builds but rejects it on Vercel", () => {
  const env = { ...origins, NEXT_PUBLIC_API_URL: "http://127.0.0.1:45417" };
  assert.deepEqual(buildOriginErrors(env), []);
  assert.equal(buildOriginErrors({ ...env, VERCEL_ENV: "preview" }).length, 1);
});

test("rejects missing, invalid, credentialed, non-HTTPS and path URLs", () => {
  for (const value of [undefined, "bad", "http://api.zarify.com.tr", "https://user:password@api.zarify.com.tr", "https://api.zarify.com.tr/api", "https://api.zarify.com.tr/?key=1"]) {
    assert.equal(buildOriginErrors({ ...origins, NEXT_PUBLIC_API_URL: value }).length, 1);
  }
});

test("showcase fails closed and does not require an API origin", () => {
  for (const ZARIFY_MODE of [undefined, "showcase", "APP", "invalid", ""]) {
    assert.deepEqual(buildOriginErrors({ ZARIFY_MODE, NEXT_PUBLIC_SITE_URL: "https://zarify.vercel.app", VERCEL_ENV: "production" }), []);
  }
  assert(buildOriginErrors({ ZARIFY_MODE: "app", NEXT_PUBLIC_SITE_URL: "https://zarify.vercel.app" }).some(e => e.includes("API_URL")));
  assert(buildOriginErrors({ ZARIFY_MODE: "showcase" }).some(e => e.includes("SITE_URL")));
});
