// Server-only: password for /costuri (the cost catalogues: IROVAL and Matrix). COSTURI_PASSWORD (a Cloudflare
// variable / secret of the worker) overrides the default, whose SHA-256 is kept here instead of the password itself.
// The session is an HMAC-signed cookie; changing the password signs everyone out.
import { cookies } from "next/headers";

export const COST_COOKIE = "vf_cost";
const DAYS = 30;
const DEFAULT_HASH = "5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5";

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
const passwordHash = async () => (process.env.COSTURI_PASSWORD ? sha256(process.env.COSTURI_PASSWORD) : DEFAULT_HASH);

async function hmac(data: string) {
  const secret = `${process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ""}:costuri:${await passwordHash()}`;
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function checkCostsPassword(input: string) {
  return safeEqual(await sha256(input), await passwordHash());
}

export async function costsToken() {
  const exp = Date.now() + DAYS * 864e5;
  return `${exp}.${await hmac(`cost.${exp}`)}`;
}

export async function hasCostsAccess() {
  const t = (await cookies()).get(COST_COOKIE)?.value;
  if (!t) return false;
  const [expStr, sig] = t.split(".");
  const exp = Number(expStr);
  if (!exp || exp < Date.now() || !sig) return false;
  return safeEqual(sig, await hmac(`cost.${exp}`));
}

export const COST_MAX_AGE = DAYS * 86400;
