import type { ReactNode } from "react";
import type { IconMark } from "@/components/product-overview/demo";

export type OverviewLink = { label: string; href: string };
export type OverviewScene = { title: string; body: string; demo: ReactNode };
/** The first part of a heading is bold and the second part is regular. */
type SplitHeading = [string, string];

export type ProductOverview = {
  path: string;
  name: string;
  /** Tint behind the hero and showcase demos. */
  wash: string;
  title: string;
  description: string;
  primary: OverviewLink;
  secondary: OverviewLink;
  hero: ReactNode;
  story: OverviewScene;
  showcase: OverviewScene;
  grid: { title: string; body: string; cards: OverviewScene[] };
  comparison: { title: string; columns: { title: string; items: string[] }[] };
  directory?: {
    heading: SplitHeading;
    body: string;
    items: { icon: IconMark; title: string; body: string; href: string }[];
  };
  options?: {
    heading: SplitHeading;
    body: string;
    headers: string[];
    rows: string[][];
  };
  /** Heading for the skills library, which the page passes in as children. */
  library?: { heading: SplitHeading; body: string };
  steps: {
    heading: SplitHeading;
    body: string;
    items: { title: string; body: string }[];
  };
  faqTopic: string;
  faqs: { question: string; answer: string }[];
  closing: string;
};
