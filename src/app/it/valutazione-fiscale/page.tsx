import { TaxValuationView, taxMetadata } from "@/app/(ro)/evaluare-pentru-impozitare/view";

export const metadata = taxMetadata("it");

export default function Page() {
  return <TaxValuationView lang="it" />;
}
