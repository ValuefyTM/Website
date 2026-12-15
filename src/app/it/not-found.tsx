import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFound";

export const metadata: Metadata = { title: "Pagina non trovata | VALUEFY", robots: { index: false } };

export default function NotFound() {
  return <NotFoundView lang="it" />;
}
