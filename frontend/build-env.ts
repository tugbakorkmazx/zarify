const buildOrigins = ["NEXT_PUBLIC_API_URL", "NEXT_PUBLIC_SITE_URL"] as const;
const reservedDomains = ["example.com", "example.net", "example.org"];

export function buildOriginErrors(env: Record<string, string | undefined>): string[] {
  const showcase = env.ZARIFY_MODE !== "app";
  return buildOrigins.flatMap((name) => {
    if (showcase && name === "NEXT_PUBLIC_API_URL") return [];
    const value = env[name]?.trim();
    if (!value) return [`${name} is required`];

    let url: URL;
    try {
      url = new URL(value);
    } catch {
      return [`${name} must be a valid origin URL`];
    }

    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(host);
    const reserved = reservedDomains.some((domain) => host === domain || host.endsWith(`.${domain}`)) ||
      /\.(?:example|invalid|test|localhost)$/.test(host);
    if (reserved || (local && env.VERCEL_ENV)) return [`${name} must use a deployed origin`];
    if (url.protocol !== "https:" && !(local && url.protocol === "http:")) {
      return [`${name} must use HTTPS outside loopback builds`];
    }
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      return [`${name} must be an origin without credentials, path, query or fragment`];
    }
    return [];
  });
}
