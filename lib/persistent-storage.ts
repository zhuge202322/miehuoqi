import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

const privateBlobAccess = "private" as const;

export function isBlobStorageEnabled() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export async function readPersistentText(blobPath: string, localPath?: string) {
  if (isBlobStorageEnabled()) {
    const result = await get(blobPath, { access: privateBlobAccess, useCache: false });
    if (result?.statusCode === 200) {
      return new Response(result.stream).text();
    }
  }

  if (!localPath) return null;
  try {
    return await fs.readFile(localPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function writePersistentText(blobPath: string, localPath: string, value: string) {
  if (isBlobStorageEnabled()) {
    await put(blobPath, value, {
      access: privateBlobAccess,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json"
    });
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error("A private Vercel Blob store must be connected before saving CMS data");
  }

  await fs.mkdir(path.dirname(localPath), { recursive: true });
  await fs.writeFile(localPath, value, "utf8");
}

export async function writePersistentUpload(
  blobPath: string,
  localPath: string,
  file: File
) {
  if (isBlobStorageEnabled()) {
    await put(blobPath, file, {
      access: privateBlobAccess,
      addRandomSuffix: false,
      cacheControlMaxAge: 31_536_000,
      contentType: file.type
    });
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error("A private Vercel Blob store must be connected before uploading images");
  }

  await fs.mkdir(path.dirname(localPath), { recursive: true });
  await fs.writeFile(localPath, Buffer.from(await file.arrayBuffer()));
}

export async function readPersistentUpload(blobPath: string, localPath: string) {
  if (isBlobStorageEnabled()) {
    const result = await get(blobPath, { access: privateBlobAccess });
    return result ? { kind: "blob" as const, result } : null;
  }

  try {
    return { kind: "local" as const, buffer: await fs.readFile(localPath) };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}
