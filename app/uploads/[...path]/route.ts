import path from "node:path";
import { NextResponse } from "next/server";
import { readUploadedFile } from "@/lib/upload-storage";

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

  try {
    const file = await readUploadedFile(segments);
    if (!file) throw new Error("Upload not found");
    const extension = path.extname(segments.at(-1) ?? "").toLowerCase();
    const contentType = contentTypes[extension] ?? "application/octet-stream";
    return new Response(file, {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Type": contentType
      }
    });
  } catch {
    return NextResponse.json({ message: "Upload not found" }, { status: 404 });
  }
}
