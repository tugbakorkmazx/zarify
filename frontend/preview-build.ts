/** Public-only overrides, scoped to the exact approved branch AND Preview environment. */
export function previewBuildOverrides(env: Record<string, string | undefined>): Record<string, string> {
  if (env.VERCEL_GIT_COMMIT_REF !== "codex/showcase-preview") return {};
  if (env.VERCEL_ENV === "production") throw new Error("This branch is Preview-only. Production deployment is not permitted.");
  if (env.VERCEL_ENV !== "preview") return {};
  return {
    ZARIFY_MODE: "showcase",
    NEXT_PUBLIC_API_URL: "",
    NEXT_PUBLIC_SITE_URL: env.VERCEL_URL ? `https://${env.VERCEL_URL}` : "https://zarify.vercel.app",
  };
}
