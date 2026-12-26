import AppPage, { appMetadata } from "@/components/os/AppPage";

export const metadata = appMetadata("qa");

export default function Page() {
  return <AppPage id="qa" />;
}
