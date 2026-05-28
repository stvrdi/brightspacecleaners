import fs from "node:fs";
import path from "node:path";

/**
 * Prefers public/logo-icon.png (mark only, no wordmark) when present.
 * Otherwise uses public/logo.png — header/footer may show a left crop to emphasize the mark.
 */
export type SiteLogoInfo =
  | { kind: "mark"; src: "/logo-icon.png" }
  | { kind: "full"; src: "/logo.png" }
  | { kind: "missing"; src: null };

export function getSiteLogoInfo(): SiteLogoInfo {
  const publicDir = path.join(process.cwd(), "public");
  if (fs.existsSync(path.join(publicDir, "logo-icon.png"))) {
    return { kind: "mark", src: "/logo-icon.png" };
  }
  if (fs.existsSync(path.join(publicDir, "logo.png"))) {
    return { kind: "full", src: "/logo.png" };
  }
  return { kind: "missing", src: null };
}
