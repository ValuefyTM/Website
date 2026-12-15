import { TermsView, termsMetadata } from "@/app/(ro)/termeni-si-conditii/view";

export const metadata = termsMetadata("it");

export default function Page() {
  return <TermsView lang="it" />;
}
