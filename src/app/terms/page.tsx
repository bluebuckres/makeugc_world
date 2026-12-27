import { LegalPage } from "@/components/page/LegalPage";
import { termsOfService as page } from "@/content/pages/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(page.meta, "/terms");

export default function TermsPage() {
  return <LegalPage {...page} />;
}
