import { agentOsOverview } from "./agent-os";
import { agentSkillsOverview } from "./agent-skills";
import { agentStudioOverview } from "./agent-studio";
import { agenticAutomationOverview } from "./agentic-automation";
import { aiWebsiteBuilderOverview } from "./ai-website-builder";
import { analyticsAndObservabilityOverview } from "./analytics-and-observability";
import { databasesOverview } from "./databases";
import { deploymentOptionsOverview } from "./deployment-options";
import { evaluationsOverview } from "./evaluations";
import { filesAndDocumentsOverview } from "./files-and-documents";
import { platformOverview } from "./platform";
import { securityAndComplianceOverview } from "./security-and-compliance";
import { selfLearningOverview } from "./self-learning";
import type { ProductOverview } from "./types";

/** The product directory pages that share the product overview layout. */
export const productOverviews: ProductOverview[] = [
  platformOverview,
  agentOsOverview,
  agentStudioOverview,
  agentSkillsOverview,
  filesAndDocumentsOverview,
  aiWebsiteBuilderOverview,
  databasesOverview,
  agenticAutomationOverview,
  selfLearningOverview,
  evaluationsOverview,
  analyticsAndObservabilityOverview,
  deploymentOptionsOverview,
  securityAndComplianceOverview,
];

export function getProductOverview(path: string) {
  return productOverviews.find((page) => page.path === path);
}
