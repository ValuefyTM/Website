import { CookiesView, cookiesMetadata } from "@/app/(ro)/politica-cookies/view";

export const metadata = cookiesMetadata("it");

export default function Page() {
  return <CookiesView lang="it" />;
}
