import { NextResponse } from "next/server";
import { adminCookieName, isAdminAuthenticated, updateAdminPassword } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "登录已失效，请重新登录" }, { status: 401 });
  }

  const body = (await request.json()) as { currentPassword?: string; newPassword?: string };
  const currentPassword = body.currentPassword ?? "";
  const newPassword = body.newPassword ?? "";

  if (newPassword.length < 10) {
    return NextResponse.json({ message: "新密码至少需要 10 个字符" }, { status: 400 });
  }
  if (newPassword === currentPassword) {
    return NextResponse.json({ message: "新密码不能与当前密码相同" }, { status: 400 });
  }
  if (!(await updateAdminPassword(currentPassword, newPassword))) {
    return NextResponse.json({ message: "当前密码不正确" }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, "", { maxAge: 0, path: "/" });
  return response;
}
