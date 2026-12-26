import fs from "node:fs";
import path from "node:path";
import { siteImages, type SiteImageKey } from "@/config/site";

/**
 * Map of image key -> whether the real file exists in /public/images.
 * Evaluated on the server at build time, so dropping a real asset into
 * /public/images automatically replaces its placeholder on the next build —
 * no component or layout changes required.
 */
export type AssetAvailability = Record<SiteImageKey, boolean>;

export function getAvailableImages(): AssetAvailability {
  const publicDir = path.join(process.cwd(), "public");
  const keys = Object.keys(siteImages) as SiteImageKey[];

  return keys.reduce<AssetAvailability>((availability, key) => {
    const relativePath = siteImages[key].src.replace(/^\/+/, "");
    availability[key] = fs.existsSync(path.join(publicDir, relativePath));
    return availability;
  }, {} as AssetAvailability);
}
