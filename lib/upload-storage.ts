import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

export function getUploadDirectory() {
  const configuredPath = process.env.UPLOAD_DIRECTORY?.trim();
  return path.resolve(process.cwd(), configuredPath || "data/uploads");
}

function resolveUploadPath(segments: string[]) {
  const uploadRoot = getUploadDirectory();
  const filePath = path.resolve(uploadRoot, ...segments);
  if (!filePath.startsWith(`${uploadRoot}${path.sep}`)) {
    throw new Error("Invalid upload path");
  }
  return filePath;
}

export async function saveUploadedFile(fileName: string, file: File) {
  const filePath = resolveUploadPath([fileName]);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await file.arrayBuffer()));
}

export async function readUploadedFile(segments: string[]) {
  const filePath = resolveUploadPath(segments);
  try {
    return await fs.readFile(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }

  // Preserve access to uploads created before the SQLite/VPS migration.
  const legacyRoot = path.resolve(process.cwd(), "public", "uploads");
  const legacyPath = path.resolve(legacyRoot, ...segments);
  if (!legacyPath.startsWith(`${legacyRoot}${path.sep}`)) return null;
  try {
    return await fs.readFile(legacyPath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}
