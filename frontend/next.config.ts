import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { buildOriginErrors } from "./build-env";
import { previewBuildOverrides } from "./preview-build";
import { resolveSiteMode } from "./src/lib/siteMode";

const isDev = process.env.NODE_ENV === "development";

export default function config(phase: string): NextConfig {
  Object.assign(process.env, previewBuildOverrides(process.env));
  // `next typegen` loads this config in the same phase but builds nothing,
  // so the check is limited to an actual `next build`.
  if (phase === PHASE_PRODUCTION_BUILD && process.argv.includes("build")) {
    const errors = buildOriginErrors(process.env);
    if (errors.length > 0) throw new Error(`Invalid build configuration:\n${errors.join("\n")}`);
  }

  const showcase = resolveSiteMode(process.env.ZARIFY_MODE) === "showcase";
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5097";
  const apiOrigin = showcase ? "" : new URL(apiUrl).origin;

  // A baseline Content-Security-Policy that the site works under as built:
  // every script, style, image and font is served from our own origin
  // (next/font self-hosts the Google fonts, next/image serves the art), and
  // the only cross-origin call is to the API. Inline scripts/styles stay
  // allowed because Next's bootstrap and React's style props need them
  // without nonces — nonces would force every page to render dynamically.
  // 'unsafe-eval' and websockets are for the dev server only.
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    `connect-src 'self'${apiOrigin ? ` ${apiOrigin}` : ""}${isDev ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    // Only once the API itself is on https — upgrading a plain-http API on a
    // local production build would break it.
    ...(apiOrigin.startsWith("https:") ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const securityHeaders = [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // Legacy twin of frame-ancestors 'none', for older browsers.
    { key: "X-Frame-Options", value: "DENY" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    },
  ];

  // Couples' invitations and the owner's page carry names, dates and
  // addresses: never indexed, whatever a crawler makes of the HTML. (Share
  // previews still work — WhatsApp and the like read Open Graph tags
  // regardless; robots.txt deliberately doesn't block these paths, or
  // crawlers could never see this header.)
  const noIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

  // Dev only: DEV_API_PROXY=http://localhost:5097 makes the dev server
  // forward /api/* to the API, so a phone on the network only needs to
  // reach port 3000 and the API can stay bound to localhost. Pair it with
  // NEXT_PUBLIC_API_URL set to the dev server's own LAN address.
  const devApiProxy = phase === PHASE_DEVELOPMENT_SERVER ? process.env.DEV_API_PROXY?.trim() : undefined;

  return {
    poweredByHeader: false,
    env: { ZARIFY_BUILD_MODE: showcase ? "showcase" : "app" },
    async rewrites() {
      return !showcase && devApiProxy ? [{ source: "/api/:path*", destination: `${devApiProxy}/api/:path*` }] : [];
    },
    // `next dev` only serves its dev assets to localhost. To open the dev
    // server from a phone on the same network, list this machine's LAN
    // address(es) — hostnames only, comma-separated — e.g.
    // DEV_ALLOWED_ORIGINS=192.168.1.20. Ignored by production builds.
    allowedDevOrigins: (process.env.DEV_ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((host) => host.trim())
      .filter(Boolean),
    async headers() {
      return [
        { source: "/(.*)", headers: [...securityHeaders, ...(process.env.VERCEL_ENV === "preview" ? noIndex : [])] },
        { source: "/davetiye/:path*", headers: noIndex },
        { source: "/davetiyem/:path*", headers: noIndex },
        { source: "/davetiyelerim/:path*", headers: noIndex },
      ];
    },
  };
}
