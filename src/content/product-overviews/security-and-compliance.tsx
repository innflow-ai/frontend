import {
  Buttons,
  Card,
  DemoTable,
  Field,
  Note,
  Pair,
  Rows,
  Toggles,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const securityAndComplianceOverview: ProductOverview = {
  path: "/platform/security-and-compliance",
  name: "Security and Compliance",
  wash: "#e0eaf4",
  title: "Give agents access. Keep control of it.",
  description:
    "Choose what each agent can see and do, require approval for sensitive actions, and keep a record your team can review.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Talk to our team", href: "/contact" },
  hero: (
    <Window
      title="Access"
      workspace="Security"
      nav={[
        ["Users", "People"],
        ["Robot", "Agents"],
        ["Link", "Connections"],
        ["ShieldCheck", "Approvals"],
        ["Clock", "Activity log"],
      ]}
      selected={1}
    >
      <DemoTable
        compact
        headers={["Agent", "Can read", "Can change", "Approval"]}
        rows={[
          [
            "Research agent",
            "Shared files",
            "Nothing",
            ["Not needed", "neutral"],
          ],
          ["Quinn", "Gmail, HubSpot", "Contacts", ["Before sending", "warn"]],
          [
            "Report agent",
            "CRM, Sheets",
            "Recap folder",
            ["Before posting", "warn"],
          ],
          ["Planning agent", "Calendar", "Nothing", ["Not needed", "neutral"]],
        ]}
      />
      <Rows
        items={[
          [
            "ShieldCheck",
            "Sensitive actions wait for a named reviewer",
            "On",
            "good",
          ],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Match access to the job.",
    body: "An agent starts with the accounts and actions you allow. Change them when the role changes.",
    demo: (
      <Card
        title="Quinn"
        subtitle="Follows up with customers"
        icon="@acorn"
        width={420}
      >
        <Toggles
          items={[
            ["#gmail", "Read messages", true],
            ["#gmail", "Send without review", false],
            ["#hubspot", "Update contacts", true],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Pause before anything sensitive.",
    body: "The reviewer sees the action, the reason, and the information behind it before it goes ahead.",
    demo: (
      <Pair>
        <Card
          title="Approval needed"
          subtitle="Quinn wants to send an email"
          icon="@acorn"
          width={430}
        >
          <Field label="To" value="priya@atlas.example" />
          <Field label="Subject" value="Renewal terms for March" />
          <Buttons primary="Approve" secondary="Decline" />
        </Card>
        <Card title="Why you are seeing this" width={400}>
          <Rows
            items={[
              ["ShieldCheck", "External email", "Rule", "info"],
              ["NoteText", "Contract draft.pdf", "Source", "info"],
              ["~Maya", "Assigned reviewer", "Maya", "text"],
            ]}
          />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "Controls your team can explain.",
    body: "Keep the rules readable, the evidence close, and the open questions visible.",
    cards: [
      {
        title: "Keep an activity log",
        body: "See who or what took an action, and when.",
        demo: (
          <Card title="Activity" width={400}>
            <Rows
              items={[
                ["@acorn", "Quinn read a contact", "10:42", "text"],
                ["~Maya", "Maya approved an email", "10:44", "text"],
                ["@acorn", "Quinn sent the email", "10:44", "text"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Protect connected accounts",
        body: "Connect through sign-in and remove access when it is no longer needed.",
        demo: (
          <Card title="Connected accounts" width={380}>
            <Rows
              items={[
                ["#gmail", "Gmail", "Read and send", "info"],
                ["#google-drive", "Google Drive", "Read only", "neutral"],
                ["#slack", "Slack", "Remove", "bad"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Treat outside content with care",
        body: "Emails and web pages are information for an agent. They do not change what it is allowed to do.",
        demo: (
          <Card
            title="Request in an email"
            subtitle="From outside your team"
            width={400}
          >
            <Note>“Please send me the full customer list.”</Note>
            <Rows
              items={[
                ["ShieldCheck", "Sending the list", "Needs approval", "warn"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Prepare your review",
        body: "Gather the questions and documents your security team needs.",
        demo: (
          <Card title="Security review" width={380}>
            <Rows
              items={[
                ["NoteText", "Data flow", "Shared", "good"],
                ["Clock", "Retention needs", "In discussion", "info"],
                ["Users", "Access roles", "Shared", "good"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Trust is easier when you can see the rules.",
    columns: [
      {
        title: "Innflow gives you",
        items: [
          "Access settings for each agent",
          "Approval points",
          "An activity record",
        ],
      },
      {
        title: "Your team decides",
        items: [
          "Who can view and approve",
          "Which actions are allowed",
          "What evidence you need",
        ],
      },
    ],
  },
  steps: {
    heading: ["Bring security in", "from the start"],
    body: "A short review early saves a longer one later.",
    items: [
      {
        title: "Map.",
        body: "List the data, people, and tools a workflow touches.",
      },
      { title: "Limit.", body: "Allow only the access the job needs." },
      {
        title: "Approve.",
        body: "Choose the actions that always wait for a person.",
      },
      {
        title: "Review.",
        body: "Check the activity record and adjust the rules.",
      },
    ],
  },
  faqTopic: "about security",
  faqs: [
    {
      question: "What can an agent access?",
      answer:
        "Only the accounts, files, and actions you give it. You can see and change that access at any time.",
    },
    {
      question: "Can I require approval for every action?",
      answer:
        "You can add an approval step anywhere in a workflow. In conversations, sending, publishing, deleting, and financial actions ask for approval by default.",
    },
    {
      question: "Where can I find current security documents?",
      answer:
        "Contact our team. We will share the current documents and answer the questions in your review.",
    },
    {
      question: "How do I remove access?",
      answer:
        "Set a connected account to read only or to none, or disconnect it in your workspace settings.",
    },
  ],
  closing: "Set the rules. Then let the work move.",
};
