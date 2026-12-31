import {
  Card,
  Flow,
  Note,
  Pair,
  Rows,
  SkillCards,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const agentSkillsOverview: ProductOverview = {
  path: "/skills",
  name: "Agent Skills",
  wash: "#ffe5d1",
  title: "Start with a skill. Make it your own.",
  description:
    "Skills are ready-made starting points for work your team repeats. Pick one, adapt the instructions, and use it in any agent or workflow.",
  primary: { label: "Browse skills", href: "#skills-library" },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Skills library"
      workspace="Library"
      nav={[
        ["StarsA", "All skills"],
        ["Users", "People"],
        ["MegaphoneA", "Marketing"],
        ["Chart", "Finance"],
        ["MessageSquare", "Support"],
        ["Checklist", "Operations"],
      ]}
      selected={0}
      action="New skill"
    >
      <SkillCards
        items={[
          [
            "@leaf",
            "Action Item Identifier",
            "Turn a conversation into tasks with owners.",
            "Support",
          ],
          [
            "@berry",
            "Brand Voice Guidelines",
            "Keep every draft sounding like you.",
            "Marketing",
          ],
          [
            "@droplet",
            "Budget Proposal",
            "Structure a request for finance to review.",
            "Finance",
          ],
          [
            "@acorn",
            "1-1 Conversation Planner",
            "Prepare a useful talk with a teammate.",
            "People",
          ],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Teach the task once.",
    body: "Write down how your team does the job. Every agent that uses the skill follows the same steps and checks.",
    demo: (
      <Card
        title="Bug Report Analysis"
        subtitle="Used by 3 agents"
        icon="StarsA"
        width={430}
      >
        <Rows
          items={[
            ["Checklist", "Group reports by cause", "Step", "text"],
            ["ExclamationTriangle", "Rate the severity", "Step", "text"],
            ["UserCheck", "Ask before closing", "Check", "warn"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Fit the skill to your process.",
    body: "Keep the parts that help and change what does not. The original stays in the library.",
    demo: (
      <Pair>
        <Card
          title="Brand Voice Guidelines"
          subtitle="Original skill"
          width={400}
        >
          <Note>Write in a friendly, professional tone.</Note>
          <Rows
            items={[
              ["NoteText", "Style guide", "Example", "neutral"],
              ["UserCheck", "Review step", "Optional", "neutral"],
            ]}
          />
        </Card>
        <Card
          title="Our brand voice"
          subtitle="Your version"
          status={["Saved", "good"]}
          width={440}
        >
          <Note>Short sentences. No jargon. Say what happens next.</Note>
          <Rows
            items={[
              ["NoteText", "House style notes", "Attached", "good"],
              ["UserCheck", "Leo reviews", "Required", "warn"],
            ]}
          />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "Small building blocks. Useful everywhere.",
    body: "A skill carries its instructions, examples, and tools with it, wherever your team uses it.",
    cards: [
      {
        title: "Find the right starting point",
        body: "Search by the job you want done or browse by team.",
        demo: (
          <Card title="Search: meeting" width={400}>
            <Rows
              items={[
                ["StarsA", "Action Item Identifier", "Support", "neutral"],
                ["StarsA", "1-1 Conversation Planner", "People", "neutral"],
                ["StarsA", "All Hands Planner", "Support", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Include the right examples",
        body: "Show the skill what good looks like in your team.",
        demo: (
          <Card title="Examples" width={400}>
            <Rows
              items={[
                ["CheckCircle", "Launch post, final", "Good example", "good"],
                ["CheckCircle", "March newsletter", "Good example", "good"],
                ["Multiply", "First draft, too long", "Avoid", "bad"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Use it in a workflow",
        body: "Drop the same skill into any step that needs it.",
        demo: (
          <Flow
            items={[
              ["Inbox", "Trigger", "New thread"],
              ["StarsA", "Skill", "Find actions", "info"],
              ["#notion", "Notion", "Add tasks"],
            ]}
          />
        ),
      },
      {
        title: "Share it with the team",
        body: "Save a skill to the workspace so teammates and their agents can use it.",
        demo: (
          <Card title="Skill access" width={380}>
            <Rows
              items={[
                ["Users", "Workspace skill", "Everyone", "info"],
                ["User", "Personal skill", "Only you", "neutral"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "A head start, with your standards built in.",
    columns: [
      {
        title: "A skill includes",
        items: ["Clear instructions", "Examples to follow", "Suggested tools"],
      },
      {
        title: "You decide",
        items: [
          "The tone and rules",
          "The sources it uses",
          "Where people review",
        ],
      },
    ],
  },
  library: {
    heading: ["Browse", "the skills library"],
    body: "A few places to begin. Every skill can be edited before you use it.",
  },
  steps: {
    heading: ["From library", "to everyday use"],
    body: "Most skills need a few edits before they feel like yours.",
    items: [
      { title: "Pick.", body: "Choose the skill closest to the job." },
      { title: "Adapt.", body: "Edit the steps, examples, and tools." },
      { title: "Try.", body: "Run it on a task you have already finished." },
      {
        title: "Share.",
        body: "Save it to the workspace for the people and agents who need it.",
      },
    ],
  },
  faqTopic: "about skills",
  faqs: [
    {
      question: "What is an agent skill?",
      answer:
        "A reusable set of instructions, examples, and tool suggestions for one kind of task. You can attach it to an agent or use it as a step in a workflow.",
    },
    {
      question: "Can I edit a skill from the library?",
      answer:
        "Yes. Add it to your workspace, then change the instructions, the examples, and when it should be used.",
    },
    {
      question: "Can several agents use the same skill?",
      answer:
        "Yes. Agents in the workspace can use a skill when a task matches its description, and you can turn that off for a single agent.",
    },
    {
      question: "How do I create my own?",
      answer:
        "Write down the task, when to use it, and the steps to follow. You can also ask an agent to help with a first draft.",
    },
  ],
  closing: "Pick a skill. Put it to work.",
};
