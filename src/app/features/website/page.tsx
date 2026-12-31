import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { aiWebsiteBuilderOverview } from "@/content/product-overviews/ai-website-builder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: `${aiWebsiteBuilderOverview.name} | Innflow`,
  description: aiWebsiteBuilderOverview.description,
  path: aiWebsiteBuilderOverview.path,
});

export default function Page() {
  return <ProductOverviewPage page={aiWebsiteBuilderOverview} />;
}
