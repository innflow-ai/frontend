import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { getPageFaqs } from "@/lib/faqs";
import { getProductOverview, productOverviews } from "./index";

vi.mock("@/lib/faqs", () => ({
  getPageFaqs: vi.fn(async (_path: string, fallback: unknown) => ({
    items: fallback,
  })),
}));

afterEach(cleanup);

describe("product overview pages", () => {
  it("covers the product directory pages that had no design", () => {
    expect(productOverviews.map((page) => page.path).sort()).toEqual([
      "/features/website",
      "/files-and-documents",
      "/platform",
      "/platform/agentic-automation",
      "/platform/analytics-and-observability",
      "/platform/deployment-options",
      "/platform/evaluations",
      "/platform/security-and-compliance",
      "/platform/self-learning",
      "/products/agent-os",
      "/products/agent-studio",
      "/products/databases",
      "/skills",
    ]);
    expect(getProductOverview("/not-a-page")).toBeUndefined();
  });

  it.each(productOverviews.map((page) => [page.path, page] as const))(
    "renders %s with its copy, calls to action and questions",
    async (_path, page) => {
      const { container } = render(await ProductOverviewPage({ page }));
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        page.title,
      );
      const hero = container.querySelector<HTMLElement>(
        '[data-page-section="Hero"]',
      );
      expect(
        within(hero as HTMLElement).getByRole("link", {
          name: page.primary.label,
        }),
      ).toHaveAttribute("data-site-cta", "primary");
      for (const { question } of page.faqs) {
        expect(screen.getByText(question)).toBeInTheDocument();
      }
      expect(page.grid.cards).toHaveLength(4);
      expect(container).not.toHaveTextContent(/Northwind|Coming soon/i);
    },
  );

  it("uses the FAQ heading set in the CMS", async () => {
    vi.mocked(getPageFaqs).mockResolvedValueOnce({
      heading: "Asked by our customers",
      items: [{ id: "one", question: "Is it live?", answer: "Yes." }],
    });
    const page = productOverviews[0] as (typeof productOverviews)[number];
    render(await ProductOverviewPage({ page }));
    expect(
      screen.getByRole("heading", { name: "Asked by our customers" }),
    ).toBeInTheDocument();
  });
});
