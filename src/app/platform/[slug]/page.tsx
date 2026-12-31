import { notFound } from "next/navigation";
import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { platformPages } from "@/content/platform";
import { getProductOverview } from "@/content/product-overviews";
import { createPageMetadata } from "@/lib/metadata";

type PlatformRouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return platformPages
    .filter(({ slug }) => slug !== "integrations")
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PlatformRouteProps) {
  const page = getProductOverview(`/platform/${(await params).slug}`);
  if (!page) notFound();
  return createPageMetadata({
    title: `${page.name} | Innflow`,
    description: page.description,
    path: page.path,
  });
}

export default async function PlatformDetailPage({
  params,
}: PlatformRouteProps) {
  const page = getProductOverview(`/platform/${(await params).slug}`);
  if (!page) notFound();
  return <ProductOverviewPage page={page} />;
}
