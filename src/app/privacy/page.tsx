import { LegalPage } from "@/components/page/LegalPage";
import { privacyPolicy as page } from "@/content/pages/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/privacy");

export default function PrivacyPage() {
  return <LegalPage {...page} />;
}
