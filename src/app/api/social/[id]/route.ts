import { getDb } from "@/lib/db";
import { canPreview } from "@/lib/preview";
import { getSocialImage } from "@/lib/listings-db";
import { contentLang } from "@/lib/listing-format";
import { asLang } from "@/i18n/lang";

export const runtime = "nodejs";

/** Share image (link preview) of a listing. The ?v= query changes whenever the image is regenerated. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await getDb();
  if (!db || !/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });
  // the cards exist in Romanian and English; any other language gets the English one (contentLang)
  const lang = contentLang(asLang(new URL(req.url).searchParams.get("lang")));
  const img = await getSocialImage(db, id, await canPreview(db), lang);
  if (img && !img.data) return new Response("Not found", { status: 404 });
  if (!img) return new Response("Not found", { status: 404 });
  const bytes = img.data instanceof ArrayBuffer ? new Uint8Array(img.data) : new Uint8Array(img.data as number[]);
  return new Response(bytes, {
    headers: { "Content-Type": img.content_type, "Cache-Control": "public, max-age=86400" },
  });
}
