import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { writePersistentUpload } from "@/lib/persistent-storage";

const allowedTypes = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/gif", ".gif"]
]);

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "登录已失效，请重新登录" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ message: "请选择图片文件" }, { status: 400 });
  }

  const extension = allowedTypes.get(file.type);
  if (!extension) {
    return NextResponse.json({ message: "仅支持 JPG、PNG、WebP 或 GIF 图片" }, { status: 400 });
  }
  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ message: "图片不能超过 8MB" }, { status: 400 });
  }

  const fileName = `${Date.now()}-${randomUUID()}${extension}`;
  await writePersistentUpload(
    `uploads/${fileName}`,
    path.join(process.cwd(), "public", "uploads", fileName),
    file
  );

  return NextResponse.json({ url: `/uploads/${fileName}` });
}
