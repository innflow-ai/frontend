import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { platformOverview } from "@/content/product-overviews/platform";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Platform | Innflow",
  description: platformOverview.description,
  path: platformOverview.path,
});

export default function PlatformPage() {
  return <ProductOverviewPage page={platformOverview} />;
}
