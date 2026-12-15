import { notFound } from "next/navigation";

// Any unknown /it/… address shows the Italian 404 (src/app/en/not-found.tsx).
export default function Missing() {
  notFound();
}
