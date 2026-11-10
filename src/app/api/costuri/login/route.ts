import { NextResponse } from "next/server";
import { checkCostsPassword, COST_COOKIE, COST_MAX_AGE, costsToken } from "@/lib/costs-auth";

/** Password form of /costuri. */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const pw = String(form?.get("password") ?? "");
  const back = new URL("/costuri", req.url);
  if (!pw || !(await checkCostsPassword(pw))) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    back.searchParams.set("eroare", "1");
    return NextResponse.redirect(back, 303);
  }
  const res = NextResponse.redirect(back, 303);
  res.cookies.set({ name: COST_COOKIE, value: await costsToken(), httpOnly: true, secure: back.protocol === "https:", sameSite: "lax", path: "/", maxAge: COST_MAX_AGE });
  return res;
}
