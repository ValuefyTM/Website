// Server-only: preview of unpublished listings. The CRM (crm.valuefy.ro, where listings are managed) creates a token in
// the shared database; /api/previzualizare checks it and keeps it in a cookie, so drafts show while it is valid.
import { cookies } from "next/headers";

export const PREVIEW_COOKIE = "vf_preview";

/** The token exists and has not expired (false when the table is missing or the database is unavailable). */
export async function validPreviewToken(db: D1Database, token: string | undefined) {
  if (!token || !/^[0-9a-f]{48}$/.test(token)) return false;
  const r = await db
    .prepare("SELECT 1 AS ok FROM listing_previews WHERE token = ? AND expires_at > ?")
    .bind(token, new Date().toISOString())
    .first<{ ok: number }>()
    .catch(() => null);
  return !!r;
}

/** True when this visitor opened a preview link from the CRM (drafts are shown to them). */
export async function canPreview(db: D1Database) {
  return validPreviewToken(db, (await cookies()).get(PREVIEW_COOKIE)?.value);
}
