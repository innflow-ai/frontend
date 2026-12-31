import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { filesAndDocumentsOverview } from "@/content/product-overviews/files-and-documents";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: `${filesAndDocumentsOverview.name} | Innflow`,
  description: filesAndDocumentsOverview.description,
  path: filesAndDocumentsOverview.path,
});

export default function Page() {
  return <ProductOverviewPage page={filesAndDocumentsOverview} />;
}
