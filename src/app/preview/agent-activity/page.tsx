import {
  AgentActivityScene,
  type SceneVariant,
} from "@/app/preview/scroll-showcase/agent-activity-scene";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Agent activity card variants | Innflow",
  description:
    "Compare light-mode styles for the homepage agent activity cards.",
  path: "/preview/agent-activity",
  noIndex: true,
});

const options: { variant: SceneVariant; name: string; note: string }[] = [
  {
    variant: "current",
    name: "Previous",
    note: "The earlier closed gray panel with 22px avatars.",
  },
  {
    variant: "soft",
    name: "A · Soft panel",
    note: "White card. Light gray panel fades into the card under a quieter agent row.",
  },
  {
    variant: "well",
    name: "B · Raised panel",
    note: "The dark reference inverted: gray card, white panel with a hairline that fades out.",
  },
  {
    variant: "open",
    name: "C · Open (live)",
    note: "No panel fill. Content sits directly on the card and fades out, like the reference Codex card.",
  },
];

export default function AgentActivityVariantsPage() {
  return (
    <main
      style={{
        padding: "112px 24px 64px",
        background: "#fff",
        color: "#1a1a1a",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, margin: "0 0 8px" }}>
          Agent activity cards
        </h1>
        <p style={{ fontSize: 16, color: "#4d4d4d", margin: "0 0 40px" }}>
          Light-mode takes on the layered reference style, shown at the homepage
          slot size.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 520px), 1fr))",
            gap: 48,
          }}
        >
          {options.map((option) => (
            <section key={option.variant} data-variant-preview={option.variant}>
              <h2 style={{ fontSize: 18, margin: "0 0 4px" }}>{option.name}</h2>
              <p style={{ fontSize: 14, color: "#4d4d4d", margin: "0 0 16px" }}>
                {option.note}
              </p>
              <div
                style={{
                  aspectRatio: "1",
                  maskImage:
                    "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
                }}
              >
                <AgentActivityScene
                  playing
                  reducedMotion={false}
                  variant={option.variant}
                />
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
