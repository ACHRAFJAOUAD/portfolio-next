import fs from "node:fs";
import path from "node:path";

const projectsDir = path.join(process.cwd(), "public", "projects");
const imageExts = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".avif"]);

/**
 * Returns the public paths of all images inside /public/projects/<id>/.
 * Files are sorted naturally (image-1, image-2, ..., image-10) so the
 * slider order is predictable. Returns an empty array when the folder
 * is missing or has no images.
 */
export function getProjectImages(id: string): string[] {
  const dir = path.join(projectsDir, id);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => {
      const stat = fs.statSync(path.join(dir, f));
      return stat.isFile() && imageExts.has(path.extname(f).toLowerCase());
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  return files.map((f) => `/projects/${id}/${encodeURIComponent(f)}`);
}

export function getProjectImagesMap(ids: string[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const id of ids) {
    const images = getProjectImages(id);
    if (images.length > 0) map[id] = images;
  }
  return map;
}
