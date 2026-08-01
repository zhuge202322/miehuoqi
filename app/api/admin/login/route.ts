import { NextResponse } from "next/server";
import {
  adminCookieName,
  adminSessionMaxAge,
  createSessionToken,
  validateCredentials
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };
  const username = body.username?.trim() ?? "";
  const password = body.password ?? "";

  if (!(await validateCredentials(username, password))) {
    return NextResponse.json({ message: "用户名或密码错误" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, await createSessionToken(username), {
    httpOnly: true,
    maxAge: adminSessionMaxAge,
    path: "/",
    sameSite: "lax",
    secure: process.env.ADMIN_COOKIE_SECURE === "true" || process.env.VERCEL === "1"
  });
  return response;
}
