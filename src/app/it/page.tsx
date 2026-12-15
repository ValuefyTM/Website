import { HomeView, homeMetadata } from "@/app/(ro)/home-view";

export const dynamic = "force-dynamic";
export const metadata = homeMetadata("it");

export default function Page() {
  return <HomeView lang="it" />;
}
