import {
  Card,
  Chat,
  Flow,
  Rows,
  Stats,
  Trace,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const platformOverview: ProductOverview = {
  path: "/platform",
  name: "Platform",
  wash: "#e0e3f4",
  title: "One place for your team, tools, and agents.",
  description:
    "Innflow brings conversations, workflows, files, and agents into one workspace, so everyday work has a clear path and people can see what needs them.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Good morning, Maya"
      workspace="Workspace"
      nav={[
        ["MessageSquare", "Channels"],
        ["Share", "Flows"],
        ["Robot", "Agents"],
        ["Folder", "Files"],
        ["Database", "Tables"],
        ["Chart", "Activity"],
        ["Settings", "Settings"],
      ]}
      selected={0}
      action="New request"
    >
      <Stats
        items={[
          ["12", "Runs today"],
          ["3", "Waiting on you"],
          ["4", "Agents active"],
        ]}
      />
      <Rows
        items={[
          ["@leaf", "Competitor brief is ready to read", "Review", "info"],
          ["@berry", "Friday pipeline recap", "In progress", "neutral"],
          ["@cloud", "Renewal reply for Atlas", "Needs approval", "warn"],
          ["@acorn", "Launch checklist updated", "Done", "good"],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Start in a conversation.",
    body: "Ask for an outcome in a channel. The right agent picks it up, and the request, files, and result stay together.",
    demo: (
      <Card title="# launch-room" subtitle="4 people, 2 agents" width={440}>
        <Chat
          items={[
            ["~Maya", "Can we get the launch recap out by Friday?"],
            [
              "@berry",
              "On it. I will use the brief and last week’s numbers.",
              "good",
            ],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "See how the pieces connect.",
    body: "A request can start in a channel, run as a workflow, use a connected record, and come back for review.",
    demo: (
      <Flow
        items={[
          ["MessageSquare", "Channel", "Request arrives"],
          ["Share", "Flow", "Steps and owners", "info"],
          ["Database", "Table", "Record found"],
          ["UserCheck", "Review", "Maya approves", "warn"],
          ["CheckCircle", "Result", "Posted back", "good"],
        ]}
      />
    ),
  },
  grid: {
    title: "Everything the work needs, together.",
    body: "Each part is useful by itself. Together they keep context, decisions, and results in one place.",
    cards: [
      {
        title: "Agents with a clear job",
        body: "Give each agent a role, the tools it can use, and the point where it should ask.",
        demo: (
          <Card title="Your agents" width={400}>
            <Rows
              items={[
                ["@leaf", "Research agent", "Active", "good"],
                ["@berry", "Report agent", "Active", "good"],
                ["@droplet", "Planning agent", "Paused", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Workflows you can follow",
        body: "See the trigger, each step, and who owns the next move.",
        demo: (
          <Card title="Lead follow-up" width={400}>
            <Rows
              items={[
                ["Zap", "New lead arrives", "Trigger", "text"],
                ["@acorn", "Draft a reply", "Agent", "text"],
                ["UserCheck", "Approve the reply", "Maya", "text"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Files and records in reach",
        body: "Keep the documents and tables a task depends on beside the work.",
        demo: (
          <Card title="Attached to this task" width={400}>
            <Rows
              items={[
                ["NoteText", "Launch brief.pdf", "Source", "info"],
                ["Database", "Customer records", "Table", "info"],
                ["Folder", "Brand assets", "Folder", "info"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "A record of what happened",
        body: "Open any run to see what was read, what changed, and who approved it.",
        demo: (
          <Card title="Pipeline recap" width={420}>
            <Trace
              items={[
                ["Read CRM", 0, 30, "good", "4s"],
                ["Draft recap", 30, 46, "good", "11s"],
                ["Review", 76, 24, "warn", "Now"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "One workspace. Clear roles for everyone in it.",
    columns: [
      {
        title: "Agents take care of",
        items: [
          "Research and drafting",
          "Repeat steps in a workflow",
          "Keeping records current",
        ],
      },
      {
        title: "Your team decides",
        items: [
          "What each agent can access",
          "Which steps need approval",
          "When the work is done",
        ],
      },
    ],
  },
  directory: {
    heading: ["Explore", "the platform"],
    body: "Go straight to the part of Innflow you need.",
    items: [
      {
        icon: "Share",
        title: "Flows",
        body: "Plan recurring work with visible steps, owners, and review points.",
        href: "/features/workflows",
      },
      {
        icon: "Robot",
        title: "Agents",
        body: "Hand an outcome to an agent and step in when judgment is needed.",
        href: "/products/ai-agents",
      },
      {
        icon: "MessageSquare",
        title: "Channels",
        body: "Keep people, agents, files, and decisions in one conversation.",
        href: "/features/communications",
      },
      {
        icon: "Wrench",
        title: "Agent Studio",
        body: "Build, test, and refine agents in one visual workspace.",
        href: "/products/agent-studio",
      },
      {
        icon: "Database",
        title: "Databases",
        body: "Give your team and agents records they can both rely on.",
        href: "/products/databases",
      },
      {
        icon: "Chart",
        title: "Analytics",
        body: "Follow each run and see where work needs attention.",
        href: "/platform/analytics-and-observability",
      },
    ],
  },
  steps: {
    heading: ["How work moves", "through Innflow"],
    body: "The path is the same whether a person or an agent takes the next step.",
    items: [
      {
        title: "Ask.",
        body: "Describe the result you want in a channel or start a saved workflow.",
      },
      {
        title: "Run.",
        body: "Agents work through the steps with the tools and files you gave them.",
      },
      {
        title: "Review.",
        body: "Decisions arrive with the draft and its sources attached.",
      },
      {
        title: "Keep.",
        body: "The result, the record, and the context stay where the team can find them.",
      },
    ],
  },
  faqTopic: "about the platform",
  faqs: [
    {
      question: "What is included in the Innflow platform?",
      answer:
        "Channels for shared conversations, Flows for repeatable work, agents, files, tables, connections to your other tools, and a record of every run.",
    },
    {
      question: "Can we start with one team?",
      answer:
        "Yes. Begin with one channel and one recurring task, then add people, agents, and workflows as they prove useful.",
    },
    {
      question: "Which tools can we connect?",
      answer:
        "Email, chat, documents, spreadsheets, and CRMs are common places to begin. Browse the integrations directory for the current list.",
    },
    {
      question: "How do people stay in control?",
      answer:
        "You choose the accounts an agent can use and where a workflow waits for approval. Sending, publishing, and deleting ask for a person’s approval in conversations by default.",
    },
  ],
  closing: "Bring the work into one place.",
};
