import localFont from "next/font/local";
import { connection } from "next/server";
import { PlansPricing } from "@/components/plans-pricing";
import { ShowcaseTheme } from "@/components/showcase-theme";
import { announcementState, saleCampaign } from "@/config/website-announcement";
import { createPageMetadata } from "@/lib/metadata";

// Typefaces from the pricing design (Figma 181:318). Loaded on this route only.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--pricing-sans",
  display: "swap",
});
const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--pricing-serif",
  display: "swap",
});
const plexMono = localFont({
  src: "../fonts/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--pricing-mono",
  display: "swap",
});

export const metadata = createPageMetadata({
  title: "Innflow Pricing | Basic, Pro, Business & Enterprise Plans",
  description:
    "Compare Innflow Basic, Pro, Business, and Enterprise plans and find the right workflow automation capacity for your team.",
  path: "/pricing",
});

export default async function PricingPage() {
  await connection();
  const { offer } = announcementState(saleCampaign, Date.now());
  return (
    <ShowcaseTheme>
      <div
        className={`${inter.variable} ${instrumentSerif.variable} ${plexMono.variable}`}
      >
        <PlansPricing offer={offer} />
      </div>
    </ShowcaseTheme>
  );
}
