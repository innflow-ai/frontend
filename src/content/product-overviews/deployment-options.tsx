import {
  Card,
  DeploymentCards,
  Flow,
  Rows,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const deploymentOptionsOverview: ProductOverview = {
  path: "/platform/deployment-options",
  name: "Deployment Options",
  wash: "#e8e0f8",
  title: "Decide where your agents run.",
  description:
    "Start on hosted Innflow today, or talk with us about private and on-premise requirements before you choose a setup.",
  primary: { label: "Talk to our team", href: "/contact" },
  secondary: { label: "Get started", href: siteConfig.signupUrl },
  hero: <DeploymentCards />,
  story: {
    title: "Begin with what you need.",
    body: "List the systems involved, where data has to stay, and who will look after the setup. The right option usually follows.",
    demo: (
      <Card
        title="Requirements"
        subtitle="Shared with your Innflow contact"
        status={["Draft", "info"]}
        width={420}
      >
        <Rows
          items={[
            ["Globe", "Data location", "Canada", "text"],
            ["Key", "Sign-in", "Company accounts", "text"],
            ["Users", "Owner", "Platform team", "text"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Know what sits on each side.",
    body: "A deployment plan names the services, the connections between them, and who is responsible for each one.",
    demo: (
      <Flow
        items={[
          ["Laptop", "Your team", "Browser and apps"],
          ["Lock", "Network boundary", "Access you approve", "warn"],
          ["Server", "Innflow workspace", "Agents and flows", "info"],
          ["Database", "Your systems", "Files and records"],
        ]}
      />
    ),
  },
  grid: {
    title: "Plan the parts that matter later.",
    body: "Settle these before rollout, while changes are still easy.",
    cards: [
      {
        title: "Choose model access",
        body: "Review which model providers are used and how data is handled.",
        demo: (
          <Card title="Model providers" width={370}>
            <Rows
              items={[
                ["#openai", "OpenAI", "Review", "neutral"],
                ["#anthropic", "Anthropic", "Review", "neutral"],
                ["#google", "Google", "Review", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Account for data location",
        body: "Write down where information is stored, processed, and supported.",
        demo: (
          <Card title="Data locations" subtitle="Example plan" width={380}>
            <Rows
              items={[
                ["Database", "Storage", "To confirm", "warn"],
                ["Server", "Processing", "To confirm", "warn"],
                ["Users", "Support", "Agreed", "good"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Prepare for a move",
        body: "List workflows and accounts first, then plan the switch and the way back.",
        demo: (
          <Card title="Migration plan" width={380}>
            <Rows
              items={[
                ["CheckCircle", "List workflows", "Done", "good"],
                ["CheckCircle", "Reconnect accounts", "Next", "info"],
                ["Refresh", "Recovery steps", "Ready", "good"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Name the owners",
        body: "Agree who handles updates, issues, and access.",
        demo: (
          <Card title="Responsibilities" width={400}>
            <Rows
              items={[
                ["~Leo", "Access and accounts", "Your team", "text"],
                ["@head", "Product updates", "Innflow", "text"],
                ["~Ana", "Connected systems", "Your team", "text"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "A shared plan before the first run.",
    columns: [
      {
        title: "We help you with",
        items: [
          "Scoping the environment",
          "A rollout checklist",
          "Validation before launch",
        ],
      },
      {
        title: "Your team brings",
        items: ["Security requirements", "System owners", "Example workflows"],
      },
    ],
  },
  options: {
    heading: ["Compare", "the options"],
    body: "Hosted is ready to use. Private and on-premise setups start with a conversation, and the final scope is agreed for each one.",
    headers: ["", "Hosted", "Private", "On-premise"],
    rows: [
      ["Who runs it", "Innflow", "Agreed together", "Your team"],
      [
        "Where it runs",
        "Innflow cloud",
        "Dedicated environment",
        "Your infrastructure",
      ],
      ["Updates", "Included", "Scheduled together", "Your maintenance window"],
      [
        "Best fit",
        "Starting quickly",
        "Stricter boundaries",
        "Full infrastructure control",
      ],
      ["How to start", "Sign up today", "Talk to our team", "Talk to our team"],
    ],
  },
  steps: {
    heading: ["From requirements", "to rollout"],
    body: "Each stage ends with something your team can check.",
    items: [
      {
        title: "Scope.",
        body: "Share requirements and confirm what is possible.",
      },
      {
        title: "Prepare.",
        body: "Set up the environment, access, and accounts.",
      },
      {
        title: "Validate.",
        body: "Run example workflows and review the results.",
      },
      {
        title: "Hand over.",
        body: "Agree on support, updates, and next steps.",
      },
    ],
  },
  faqTopic: "about deployment",
  faqs: [
    {
      question: "Which option should we choose?",
      answer:
        "Most teams can begin with the hosted option. If you have strict network, location, or infrastructure requirements, talk to us and we will work through them together.",
    },
    {
      question: "Can we start hosted and move later?",
      answer:
        "Talk to us before you plan a move. We will look at the workflows, accounts, and records involved and tell you what is possible.",
    },
    {
      question: "Where is our data stored?",
      answer:
        "Hosted Innflow stores data with the cloud providers that run the service. Ask our team for the current providers and locations.",
    },
    {
      question: "Who handles updates?",
      answer:
        "We handle updates for hosted Innflow. For any other setup, the schedule and the owner are agreed before rollout.",
    },
  ],
  closing: "Plan a setup your team can support.",
};
