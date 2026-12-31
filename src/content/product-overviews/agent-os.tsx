import {
  Buttons,
  Card,
  Diff,
  Field,
  Flow,
  Pair,
  Rows,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const agentOsOverview: ProductOverview = {
  path: "/products/agent-os",
  name: "Agent OS",
  wash: "#e0eaf4",
  title: "Give every agent a clear path to follow.",
  description:
    "Agent OS coordinates the agents, skills, tools, and review points behind your work, so a request becomes a process your team can understand and guide.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Explore Agent Studio", href: "/products/agent-studio" },
  hero: (
    <Pair mobile="second">
      <Card
        title="Shared request"
        subtitle="Quarterly business review"
        width={300}
      >
        <Rows
          items={[
            ["~Maya", "Maya Chen", "Owner", "text"],
            ["Clock", "Due Friday", "4 PM", "text"],
          ]}
        />
      </Card>
      <Card
        title="Coordinator"
        subtitle="One request, four focused jobs"
        icon="@cloud"
        width={460}
      >
        <Rows
          items={[
            ["@leaf", "Research agent", "Sources attached", "good"],
            ["@droplet", "Planning agent", "Outline ready", "good"],
            ["@berry", "Report agent", "Writing", "info"],
            ["@amber", "Reviewer", "Waiting for draft", "neutral"],
          ]}
        />
      </Card>
      <Card
        title="Shared context"
        subtitle="Every agent sees the same facts"
        width={270}
      >
        <Rows
          items={[
            ["NoteText", "Account brief"],
            ["Database", "Revenue table"],
            ["CheckCircle", "Scope approved"],
          ]}
        />
      </Card>
    </Pair>
  ),
  story: {
    title: "Break big work into clear jobs.",
    body: "Give each agent one part of the task, the context it needs, and an explicit handoff to whoever comes next.",
    demo: (
      <Card
        title="Handoff to Report agent"
        subtitle="From Planning agent"
        icon="@droplet"
        width={420}
      >
        <Field label="What is done" value="Outline approved by Maya" />
        <Field label="What comes next" value="Draft sections two and three" />
        <Rows items={[["NoteText", "QBR outline.docx", "Attached", "info"]]} />
      </Card>
    ),
  },
  showcase: {
    title: "Routine steps run. Exceptions stop.",
    body: "Use a defined path for the work you know, and let an agent reason where the answer depends on context.",
    demo: (
      <Flow
        items={[
          ["Inbox", "Request", "Email arrives"],
          ["Share", "Is it complete?", "Condition", "info"],
        ]}
        branches={[
          ["@acorn", "Prepare answer", "Agent replies", "good"],
          ["~Maya", "Ask Maya", "Account missing", "warn"],
        ]}
      />
    ),
  },
  grid: {
    title: "The controls behind coordinated agents.",
    body: "Reuse what works, choose where people step in, and improve the process as you learn.",
    cards: [
      {
        title: "Reuse skills and tools",
        body: "Bring a tested skill into another workflow without rebuilding it.",
        demo: (
          <Card title="Shared skills" width={400}>
            <Rows
              items={[
                ["StarsA", "Extract action items", "4 flows", "info"],
                ["StarsA", "Summarize a thread", "7 flows", "info"],
                ["StarsA", "Prepare a response", "3 flows", "info"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Match the model to the task",
        body: "Assign models by job and compare results on your own examples.",
        demo: (
          <Card title="Model assignments" width={400}>
            <Rows
              items={[
                ["EditPen", "Drafting", "Writing model", "neutral"],
                ["Goals", "Planning", "Reasoning model", "neutral"],
                ["NoteText", "Extraction", "Document model", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Pause for a person",
        body: "Hold an action until the right reviewer has seen the draft and its context.",
        demo: (
          <Card
            title="Approval needed"
            subtitle="Reply to Atlas about renewal terms"
            width={400}
          >
            <Rows items={[["~Maya", "Maya Chen", "Reviewer", "text"]]} />
            <Buttons primary="Approve" secondary="Request changes" />
          </Card>
        ),
      },
      {
        title: "Improve the next run",
        body: "Turn a correction into a reviewed change to the instructions.",
        demo: (
          <Card title="Proposed change" width={400}>
            <Diff
              before="Draft without a source"
              after="Attach the source to every claim"
            />
            <Buttons primary="Test change" secondary="Dismiss" />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Agents coordinate. People set the rules.",
    columns: [
      {
        title: "Agent OS handles",
        items: [
          "Passing context between agents",
          "Running steps in order",
          "Stopping at review points",
        ],
      },
      {
        title: "Your team sets",
        items: [
          "Roles and access",
          "Approval rules",
          "What a good result looks like",
        ],
      },
    ],
  },
  steps: {
    heading: ["From one request", "to a coordinated run"],
    body: "Set the structure once, then adjust it as the work changes.",
    items: [
      {
        title: "Map the work.",
        body: "List the steps, the decisions, and the systems involved.",
      },
      {
        title: "Assign the roles.",
        body: "Choose which agent or person owns each step.",
      },
      {
        title: "Set the stops.",
        body: "Mark the actions that should wait for approval.",
      },
      {
        title: "Review the run.",
        body: "Check what happened and refine the instructions.",
      },
    ],
  },
  faqTopic: "about Agent OS",
  faqs: [
    {
      question: "What does Agent OS do?",
      answer:
        "It coordinates several agents working on the same request. It passes context between them, runs steps in order, and stops where you asked for a review.",
    },
    {
      question: "How is it different from Agent Studio?",
      answer:
        "Agent Studio is where you build and test an agent. Agent OS is how agents, skills, tools, and people work together once a request is running.",
    },
    {
      question: "Can agents hand work to each other?",
      answer:
        "Yes. One step can pass its result to the next, and a coordinating agent can give focused tasks to other agents.",
    },
    {
      question: "Where do approvals happen?",
      answer:
        "In the channel or workflow where the work is happening. The reviewer sees the draft and can approve it or send it back.",
    },
  ],
  closing: "Put your agents on the same page.",
};
