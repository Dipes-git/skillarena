import fs from "node:fs/promises";
import path from "node:path";
import { UPLOADS_ROOT } from "../config/path.js";

export function uploadPath(relativePath) {
  return path.join(UPLOADS_ROOT, relativePath);
}

export async function removeUpload(relativePath) {
  if (!relativePath) return;
  const cleaned = relativePath.replace(/^\/?uploads\//, "");
  const fullPath = uploadPath(cleaned);
  if (!fullPath.startsWith(UPLOADS_ROOT + path.sep)) return;
  await fs.unlink(fullPath).catch(() => {});
}
