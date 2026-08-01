import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getCmsData, saveCmsData } from "@/lib/cms-store";
import type { CmsData } from "@/lib/cms-types";

function unauthorized() {
  return NextResponse.json({ message: "登录已失效，请重新登录" }, { status: 401 });
}

function isValidContent(value: unknown): value is CmsData {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<CmsData>;
  const recordsAreObjects = (items: unknown[] | undefined) =>
    Boolean(items?.every((item) => item && typeof item === "object"));
  return (
    Array.isArray(data.categories) &&
    Array.isArray(data.products) &&
    Array.isArray(data.sectionImages) &&
    recordsAreObjects(data.categories) &&
    recordsAreObjects(data.products) &&
    recordsAreObjects(data.sectionImages) &&
    Boolean(data.company && typeof data.company.siteName === "string" && data.company.siteName.trim())
  );
}

function hasUniqueIds(items: { id: string }[]) {
  return new Set(items.map((item) => item.id)).size === items.length;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) return unauthorized();
  return NextResponse.json(await getCmsData());
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) return unauthorized();

  const body = (await request.json()) as unknown;
  if (!isValidContent(body)) {
    return NextResponse.json({ message: "提交的数据格式无效" }, { status: 400 });
  }

  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (
    !hasUniqueIds(body.categories) ||
    !hasUniqueIds(body.products) ||
    !hasUniqueIds(body.sectionImages) ||
    body.categories.some((item) => !slugPattern.test(item.id)) ||
    body.products.some((item) => !slugPattern.test(item.id))
  ) {
    return NextResponse.json({ message: "类目、产品或图片标识重复或格式无效" }, { status: 400 });
  }

  const categoryIds = new Set(body.categories.map((item) => item.id));
  if (body.products.some((item) => !categoryIds.has(item.categoryId))) {
    return NextResponse.json({ message: "有产品引用了不存在的类目" }, { status: 400 });
  }

  const saved = await saveCmsData(body);
  revalidatePath("/", "layout");
  return NextResponse.json(saved);
}
