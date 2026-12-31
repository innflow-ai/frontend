import {
  Buttons,
  Card,
  Field,
  Flow,
  Pair,
  Rows,
  StudioCanvas,
  Toggles,
  Trace,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const agentStudioOverview: ProductOverview = {
  path: "/products/agent-studio",
  name: "Agent Studio",
  wash: "#e8e0f8",
  title: "Build an agent around the way you work.",
  description:
    "Describe the job, connect the tools, and try it on real examples. Agent Studio keeps the instructions, tools, and test runs in one visual workspace.",
  primary: { label: "Start building", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Customer follow-up"
      workspace="Studio"
      nav={[
        ["Zap", "Trigger"],
        ["Robot", "Agent"],
        ["Link", "Connected tool"],
        ["Share", "Condition"],
        ["UserCheck", "Human review"],
      ]}
      selected={1}
      status={["Draft", "neutral"]}
      action="Test run"
    >
      <StudioCanvas
        nodes={[
          ["Inbox", "New customer request", "Trigger"],
          ["@acorn", "Prepare a reply", "Agent", "info"],
          ["~Maya", "Review before sending", "Human review", "warn"],
        ]}
      >
        <Field label="Agent" value="Prepare a reply" />
        <Field
          label="Instructions"
          value="Answer from the handbook. Cite the source."
        />
        <Rows
          items={[
            ["#gmail", "Read messages", "On", "good"],
            ["#google-drive", "Read files", "On", "good"],
          ]}
        />
      </StudioCanvas>
    </Window>
  ),
  story: {
    title: "Begin wherever you like.",
    body: "Describe the task in plain words, adapt a skill your team already uses, or place each step on the canvas yourself.",
    demo: (
      <Card
        title="Create an agent"
        subtitle="Choose a starting point"
        width={440}
      >
        <Rows
          items={[
            ["EditPen", "Describe the task", "Start from a prompt", "text"],
            ["StarsA", "Use a skill", "Ready to adapt", "selected"],
            ["DashboardPlus", "Blank canvas", "Build step by step", "text"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Test it before anyone relies on it.",
    body: "Run sample requests, compare the answer with what you expected, and open the step that went wrong.",
    demo: (
      <Pair>
        <Card title="Sample requests" subtitle="Checked by Maya" width={430}>
          <Rows
            items={[
              ["CheckCircle", "Refund question", "Looks right", "good"],
              ["CheckCircle", "Change of address", "Looks right", "good"],
              ["CheckCircle", "Invoice copy", "Looks right", "good"],
              ["ExclamationTriangle", "Contract renewal", "Needs work", "warn"],
            ]}
          />
        </Card>
        <Card
          title="Contract renewal"
          subtitle="The reply missed a detail"
          width={430}
        >
          <Field label="Expected" value="Renewal date and account owner" />
          <Field label="Actual" value="Renewal date only" />
          <Buttons primary="Open step" secondary="Skip" />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "Everything between the idea and the handoff.",
    body: "Shape the agent, connect it, check it, and publish when your team is ready.",
    cards: [
      {
        title: "Make the logic visible",
        body: "See each trigger, decision, and approval on one canvas.",
        demo: (
          <Flow
            items={[
              ["Zap", "Trigger", "New request"],
              ["@acorn", "Draft", "Agent", "info"],
              ["UserCheck", "Review", "Maya", "warn"],
            ]}
          />
        ),
      },
      {
        title: "Connect only what it needs",
        body: "Choose the accounts and the actions this agent can use.",
        demo: (
          <Card title="Tool access" width={380}>
            <Toggles
              items={[
                ["#gmail", "Read messages", true],
                ["#slack", "Post updates", true],
                ["#google-sheets", "Edit any sheet", false],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Find the step that failed",
        body: "Follow the run to the step that needs work and inspect its input.",
        demo: (
          <Card title="Test run" width={420}>
            <Trace
              items={[
                ["Read request", 0, 24, "good", "2s"],
                ["Find account", 24, 30, "warn", "Stuck"],
                ["Prepare reply", 54, 0, "neutral", "Wait"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Publish when it is ready",
        body: "Go live after the right people have looked at the result.",
        demo: (
          <Card title="Before you publish" width={380}>
            <Rows
              items={[
                ["CheckCircle", "Sample requests checked", "Done", "good"],
                ["CheckCircle", "Tools connected", "Done", "good"],
                ["UserCheck", "Final look from Maya", "Next", "info"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Build quickly. Release with care.",
    columns: [
      {
        title: "The studio gives you",
        items: [
          "A visual canvas",
          "Reusable skills",
          "Test runs you can inspect",
        ],
      },
      {
        title: "You choose",
        items: [
          "The tools an agent can use",
          "The examples it must pass",
          "When it goes live",
        ],
      },
    ],
  },
  steps: {
    heading: ["From first idea", "to published agent"],
    body: "Four steps, and you can return to any of them.",
    items: [
      {
        title: "Describe.",
        body: "Write what the agent should do and what a good answer includes.",
      },
      { title: "Connect.", body: "Add the tools, files, and people involved." },
      { title: "Test.", body: "Try familiar requests and the awkward ones." },
      { title: "Publish.", body: "Turn it on, then watch its first runs." },
    ],
  },
  faqTopic: "about Agent Studio",
  faqs: [
    {
      question: "Do I need to write code?",
      answer:
        "No. You can describe the task in plain words or place steps on a canvas, then adjust the instructions, tools, and review points.",
    },
    {
      question: "Can I start from an existing skill?",
      answer:
        "Yes. Browse the skills library, add one to your workspace, and change the instructions to match how your team works.",
    },
    {
      question: "How do I test an agent?",
      answer:
        "Start a test run with a sample request, then open the run to read what each step received and returned.",
    },
    {
      question: "Can I change an agent after it is live?",
      answer:
        "Yes. Edit its instructions, tools, or review points at any time, then run a test before your team relies on the new wording.",
    },
  ],
  closing: "Build your first agent around one real task.",
};
