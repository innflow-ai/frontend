import type { Metadata } from "next";
import { ProductOverviewPage } from "@/components/product-overview/product-overview-page";
import { SkillsLibrary } from "@/components/skills-library";
import { agentSkillsOverview } from "@/content/product-overviews/agent-skills";
import { createPageMetadata } from "@/lib/metadata";
import { getSkillCategories, getSkills } from "@/lib/skills";
import styles from "./page.module.css";

export const revalidate = 60;

export const metadata: Metadata = createPageMetadata({
  title: "Agent Skills Library | Innflow",
  description:
    "Browse 300+ ready-made agent skills for finance, HR, marketing, operations, and more — each one a reusable workflow your AI agents can run.",
  path: "/skills",
});

export default async function SkillsIndexPage() {
  const [skills, categories] = await Promise.all([
    getSkills(),
    getSkillCategories(),
  ]);

  return (
    <ProductOverviewPage page={agentSkillsOverview}>
      <div className={styles.library}>
        {skills.length === 0 ? (
          <div className={styles.empty}>
            <p>No skills yet. The agent skills library is on the way.</p>
          </div>
        ) : (
          <SkillsLibrary skills={skills} categories={categories} />
        )}
      </div>
    </ProductOverviewPage>
  );
}
