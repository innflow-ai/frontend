import {
  Bars,
  Card,
  Pair,
  Rows,
  Stats,
  Trace,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const analyticsAndObservabilityOverview: ProductOverview = {
  path: "/platform/analytics-and-observability",
  name: "Analytics and Observability",
  wash: "#e0e3f4",
  title: "See every run, from first step to final result.",
  description:
    "Follow what your agents did, how long it took, and where work is waiting, without asking around for an update.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Activity"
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
      selected={5}
      status={["Example data", "neutral"]}
      action="This week"
    >
      <Stats
        items={[
          ["148", "Runs this week"],
          ["141", "Completed"],
          ["4", "Waiting"],
          ["3", "Need attention"],
        ]}
      />
      <Bars
        values={[48, 62, 55, 78, 92, 34, 28]}
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        highlight={4}
        tall
      />
    </Window>
  ),
  story: {
    title: "Know what needs you today.",
    body: "Start with the runs that stopped, are waiting for a decision, or took longer than usual.",
    demo: (
      <Card title="Needs attention" width={440}>
        <Rows
          items={[
            ["ExclamationTriangle", "CRM sync stopped", "Reconnect", "bad"],
            ["~Maya", "Renewal reply", "Your approval", "warn"],
            ["Clock", "Weekly digest", "Slower than usual", "neutral"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Open a run and read the whole story.",
    body: "See the trigger, each step, the tools it used, and the time spent, in order.",
    demo: (
      <Pair>
        <Card
          title="Friday pipeline recap"
          subtitle="Run took 48 seconds"
          width={560}
        >
          <Trace
            items={[
              ["Schedule", 0, 4, "neutral", "1s"],
              ["Read CRM", 4, 26, "good", "12s"],
              ["Read sheet", 10, 18, "good", "9s"],
              ["Write recap", 32, 44, "info", "21s"],
              ["Post to Slack", 78, 12, "good", "5s"],
            ]}
          />
        </Card>
        <Card
          title="Write recap"
          subtitle="Report agent"
          icon="@berry"
          width={340}
        >
          <Rows
            items={[
              ["Inbox", "Input", "2 sources", "text"],
              ["NoteText", "Output", "Recap draft", "text"],
              ["CreditCard", "Credits used", "6", "text"],
            ]}
          />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "The details behind the dashboard.",
    body: "Move from the weekly picture to the exact step that explains it.",
    cards: [
      {
        title: "Compare over time",
        body: "Look at the same work across weeks to see what changed.",
        demo: (
          <Card title="Completed runs" subtitle="Example data" width={390}>
            <Bars
              values={[44, 52, 60, 58, 76, 90]}
              labels={["W1", "W2", "W3", "W4", "W5", "W6"]}
              highlight={5}
            />
          </Card>
        ),
      },
      {
        title: "Understand the cost",
        body: "See which workflows use the most credits, and why.",
        demo: (
          <Card title="Credits by workflow" subtitle="Example data" width={430}>
            <Trace
              items={[
                ["Research brief", 0, 82, "info", "412"],
                ["Lead follow-up", 0, 54, "info", "268"],
                ["Weekly digest", 0, 22, "info", "110"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Find the slow step",
        body: "Separate a slow connection from a step that needs new instructions.",
        demo: (
          <Card title="Lead follow-up" width={430}>
            <Trace
              items={[
                ["Read form", 0, 10, "good", "2s"],
                ["CRM lookup", 10, 66, "warn", "31s"],
                ["Draft reply", 76, 24, "good", "9s"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Check your connections",
        body: "Know when an account needs attention before work piles up.",
        demo: (
          <Card title="Connections" width={370}>
            <Rows
              items={[
                ["#gmail", "Gmail", "Connected", "good"],
                ["#hubspot", "HubSpot", "Sign in again", "bad"],
                ["#slack", "Slack", "Connected", "good"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Less guessing. Better questions.",
    columns: [
      {
        title: "Innflow records",
        items: [
          "Every step and tool call",
          "Time and credits used",
          "Errors and retries",
        ],
      },
      {
        title: "Your team reviews",
        items: [
          "What needs attention",
          "Which results matter",
          "What to improve next",
        ],
      },
    ],
  },
  steps: {
    heading: ["From a question", "to a clear answer"],
    body: "Use the same path for a quick check or a deeper review.",
    items: [
      { title: "Notice.", body: "See the run that stopped or took too long." },
      { title: "Open.", body: "Read its steps, inputs, and outputs in order." },
      {
        title: "Fix.",
        body: "Reconnect a tool, answer a question, or edit a step.",
      },
      { title: "Compare.", body: "Check that the next runs look better." },
    ],
  },
  faqTopic: "about analytics",
  faqs: [
    {
      question: "What does a run record include?",
      answer:
        "The trigger, each step in order, the tools it used, inputs and outputs, timing, and any approval along the way.",
    },
    {
      question: "Can I see credit use by workflow?",
      answer:
        "Yes. Analytics shows credit use over time and by workflow, so you can see where it goes.",
    },
    {
      question: "How do I find a failed step?",
      answer:
        "Open the run and look for the step marked as failed. Its input, output, and error are there to read.",
    },
    {
      question: "Who can see run history?",
      answer:
        "People with access to a workflow can see its runs. Only the workflow’s owner can cancel or delete them.",
    },
  ],
  closing: "Stop asking for updates. Open the run.",
};
