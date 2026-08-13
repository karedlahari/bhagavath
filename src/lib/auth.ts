import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "./db";

const SESSION_COOKIE = "bgvm_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
  role: string;
  expiresAt: number;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

async function simpleSign(data: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Buffer.from(sig).toString("base64url");
}

export async function createSession(userId: string): Promise<string> {
  const user = await prisma.adminUser.findUnique({ where: { id: userId } });
  if (!user) throw new Error("User not found");
  const session: AdminSession = { userId: user.id, email: user.email, name: user.name, role: user.role, expiresAt: Date.now() + SESSION_MAX_AGE * 1000 };
  const sessionData = Buffer.from(JSON.stringify(session)).toString("base64");
  const secret = process.env.ADMIN_SESSION_SECRET || "fallback-secret-change-in-production";
  const signature = await simpleSign(sessionData, secret);
  return `${sessionData}.${signature}`;
}

export async function getSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const c = cookieStore.get(SESSION_COOKIE);
    if (!c) return null;
    const [sessionData, signature] = c.value.split(".");
    if (!sessionData || !signature) return null;
    const secret = process.env.ADMIN_SESSION_SECRET || "fallback-secret-change-in-production";
    const expected = await simpleSign(sessionData, secret);
    if (signature !== expected) return null;
    const session: AdminSession = JSON.parse(Buffer.from(sessionData, "base64").toString("utf-8"));
    if (session.expiresAt < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");
  return session;
}
