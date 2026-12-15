import { PrivacyView, privacyMetadata } from "@/app/(ro)/politica-de-confidentialitate/view";

export const metadata = privacyMetadata("it");

export default function Page() {
  return <PrivacyView lang="it" />;
}
