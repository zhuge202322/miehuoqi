import path from "node:path";
import { NextResponse } from "next/server";
import { readPersistentUpload } from "@/lib/persistent-storage";

export const dynamic = "force-dynamic";

const contentTypes: Record<string, string> = {
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};

type UploadRouteProps = {
  params: Promise<{ path: string[] }>;
};

export async function GET(_request: Request, { params }: UploadRouteProps) {
  const { path: segments } = await params;
  if (
    !segments.length ||
    segments.some((segment) => !/^[a-zA-Z0-9._-]+$/.test(segment) || segment === "." || segment === "..")
  ) {
    return NextResponse.json({ message: "Invalid upload path" }, { status: 400 });
  }

  const uploadRoot = path.resolve(process.cwd(), "public", "uploads");
  const filePath = path.resolve(uploadRoot, ...segments);
  if (!filePath.startsWith(`${uploadRoot}${path.sep}`)) {
    return NextResponse.json({ message: "Invalid upload path" }, { status: 400 });
  }

  try {
    const file = await readPersistentUpload(`uploads/${segments.join("/")}`, filePath);
    if (!file) throw new Error("Upload not found");

    if (file.kind === "blob") {
      if (file.result.statusCode !== 200) throw new Error("Upload not found");
      return new Response(file.result.stream, {
        headers: {
          "Cache-Control": file.result.blob.cacheControl,
          "Content-Type": file.result.blob.contentType
        }
      });
    }

    const contentType = contentTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
    return new Response(file.buffer, {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Type": contentType
      }
    });
  } catch {
    return NextResponse.json({ message: "Upload not found" }, { status: 404 });
  }
}
