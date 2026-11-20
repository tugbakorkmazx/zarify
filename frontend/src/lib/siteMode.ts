/** Mode is locked to the build; changing modes requires a new build. Unknown/unset is showcase. */
export function resolveSiteMode(value: string | undefined): "showcase" | "app" {
  return value === "app" ? "app" : "showcase";
}
export function isShowcaseMode() {
  return resolveSiteMode(process.env.ZARIFY_BUILD_MODE ?? process.env.ZARIFY_MODE) === "showcase";
}
