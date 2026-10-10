import { getDb } from "@/lib/db";
import { PREVIEW_COOKIE, validPreviewToken } from "@/lib/preview";

export const runtime = "nodejs";

/** Opened from the CRM's "Previzualizează pe site": keeps the token in a cookie and shows the listing, even as a draft. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("t") ?? "";
  const to = url.searchParams.get("to") ?? "/imobiliare";
  const path = /^\/(?:imobiliare|en\/properties)(?:\/[a-z0-9-]*)?$/.test(to) ? to : "/imobiliare";
  const db = await getDb();
  if (!db || !(await validPreviewToken(db, token))) {
    return new Response("Linkul de previzualizare a expirat. Deschide-l din nou din CRM.", { status: 403, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
  }
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return new Response(null, {
    status: 302,
    headers: {
      Location: path,
      "Set-Cookie": `${PREVIEW_COOKIE}=${token}; Path=/; Max-Age=${7 * 86400}; HttpOnly; SameSite=Lax${secure}`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
