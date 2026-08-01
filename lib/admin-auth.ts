import "server-only";

import path from "node:path";
import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { readPersistentText, writePersistentText } from "./persistent-storage";

export const adminCookieName = "miehuoqi_admin_session";
const sessionLifetimeSeconds = 60 * 60 * 12;
const scrypt = promisify(scryptCallback);
const authDataPath = path.join(process.cwd(), "data", "admin-auth.json");
const authBlobPath = "cms/admin-auth.json";

type AdminAuthRecord = {
  version: 1;
  passwordHash: string;
  sessionVersion: string;
  updatedAt: string;
};

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_SESSION_SECRET is required in production");
  }
  return "local-development-session-secret";
}

function initialAdminPassword() {
  const password = process.env.ADMIN_PASSWORD;
  if (password) return password;
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_PASSWORD is required in production");
  }
  return "change-me-now";
}

function sign(value: string) {
  return createHmac("sha256", sessionSecret()).update(value).digest("base64url");
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

async function readAuthRecord() {
  const raw = await readPersistentText(authBlobPath, authDataPath);
  return raw ? (JSON.parse(raw) as AdminAuthRecord) : null;
}

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt:${salt}:${derivedKey.toString("hex")}`;
}

async function verifyPassword(password: string, encodedHash: string) {
  const [algorithm, salt, expectedHash] = encodedHash.split(":");
  if (algorithm !== "scrypt" || !salt || !expectedHash) return false;
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return safeEqual(derivedKey.toString("hex"), expectedHash);
}

async function currentSessionVersion() {
  return (await readAuthRecord())?.sessionVersion ?? "environment-password-v1";
}

export async function validateCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME ?? "admin";
  if (!safeEqual(username, expectedUsername)) return false;

  const record = await readAuthRecord();
  if (record) return verifyPassword(password, record.passwordHash);
  return safeEqual(password, initialAdminPassword());
}

export async function updateAdminPassword(currentPassword: string, newPassword: string) {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  if (!(await validateCredentials(username, currentPassword))) return false;

  const record: AdminAuthRecord = {
    version: 1,
    passwordHash: await hashPassword(newPassword),
    sessionVersion: randomBytes(16).toString("hex"),
    updatedAt: new Date().toISOString()
  };
  await writePersistentText(
    authBlobPath,
    authDataPath,
    `${JSON.stringify(record, null, 2)}\n`
  );
  return true;
}

export async function createSessionToken(username: string) {
  const payload = Buffer.from(
    JSON.stringify({
      username,
      expiresAt: Date.now() + sessionLifetimeSeconds * 1000,
      sessionVersion: await currentSessionVersion()
    })
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export async function verifySessionToken(token?: string) {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      expiresAt: number;
      sessionVersion: string;
    };
    return (
      session.expiresAt > Date.now() &&
      safeEqual(session.sessionVersion, await currentSessionVersion())
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(adminCookieName)?.value);
}

export const adminSessionMaxAge = sessionLifetimeSeconds;
