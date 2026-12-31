import {
  Buttons,
  Card,
  Chat,
  Chips,
  DemoTable,
  Flow,
  Rows,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const databasesOverview: ProductOverview = {
  path: "/products/databases",
  name: "Databases",
  wash: "#e0eaf4",
  title: "Shared records your team and agents can trust.",
  description:
    "Keep customers, projects, and requests in tables that people can edit and agents can use, so everyone works from the same facts.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Customer follow-ups"
      workspace="Workspace"
      nav={[
        ["Database", "Customers"],
        ["Database", "Follow-ups"],
        ["Database", "Projects"],
        ["Database", "Requests"],
        ["Plus", "New table"],
      ]}
      selected={1}
      status={["5 records", "neutral"]}
      action="Add record"
    >
      <DemoTable
        compact
        headers={["Account", "Owner", "Next step", "Status"]}
        rows={[
          ["Atlas", "Maya Chen", "Send renewal terms", ["In review", "warn"]],
          ["Northstar", "Leo Park", "Book a call", ["Ready", "good"]],
          ["Cedar", "Quinn, agent", "Draft reply", ["Working", "info"]],
          ["Harbor", "Ana Silva", "Share invoice", ["Ready", "good"]],
          ["Summit", "Sam Ortiz", "Confirm scope", ["New", "neutral"]],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Give shared facts one home.",
    body: "Stop copying the same details between sheets and messages. Update a record once and use it everywhere it matters.",
    demo: (
      <Card
        title="Atlas"
        subtitle="Customer record"
        status={["Up to date", "good"]}
        width={400}
      >
        <Rows
          items={[
            ["~Maya", "Owner", "Maya Chen", "text"],
            ["CalendarCheck", "Renewal", "March 14", "text"],
            ["Checklist", "Status", "In review", "text"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Put a record to work.",
    body: "A workflow can look up a record, prepare the next step, and write the result back after a review.",
    demo: (
      <Flow
        items={[
          ["Database", "Find the record", "Atlas is in review"],
          ["@acorn", "Prepare terms", "Reads the record", "info"],
          ["~Maya", "Approve", "Maya checks the draft", "warn"],
          ["Database", "Record updated", "Terms sent", "good"],
        ]}
      />
    ),
  },
  grid: {
    title: "Structured enough for agents. Simple enough for people.",
    body: "Use familiar tables, ask questions in plain words, and let workflows keep rows current.",
    cards: [
      {
        title: "Use the right field types",
        body: "Set dates, numbers, and statuses so records stay consistent.",
        demo: (
          <Card title="Edit fields" width={370}>
            <Rows
              items={[
                ["NoteText", "Account", "Text", "neutral"],
                ["CreditCard", "Amount", "Number", "neutral"],
                ["CalendarCheck", "Renewal", "Date", "neutral"],
                ["Checklist", "Status", "Dropdown", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Ask a question",
        body: "Get an answer from your records and open the rows behind it.",
        demo: (
          <Card width={410}>
            <Chat
              items={[
                ["~Ana", "Which renewals are due in March?"],
                [
                  "@head",
                  "Two: Atlas on March 14 and Harbor on March 28.",
                  "good",
                ],
              ]}
            />
            <Chips items={["Atlas", "Harbor"]} />
          </Card>
        ),
      },
      {
        title: "Focus the view",
        body: "Filter the rows to see only what needs attention.",
        demo: (
          <Card title="Follow-ups" width={380}>
            <Chips items={["Status: In review"]} />
            <Rows
              items={[
                ["Database", "Atlas", "In review", "warn"],
                ["Database", "Linden", "In review", "warn"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Bring in a CSV",
        body: "Import the rows you already keep, then check the columns.",
        demo: (
          <Card title="Import customers.csv" width={390}>
            <Rows
              items={[
                ["CheckCircle", "Account", "Text", "neutral"],
                ["CheckCircle", "Renewal", "Date", "neutral"],
                ["CheckCircle", "Status", "Dropdown", "neutral"],
              ]}
            />
            <Buttons primary="Import rows" secondary="Cancel" />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "One set of facts. Clear rules for changing them.",
    columns: [
      {
        title: "Agents can",
        items: [
          "Look up records",
          "Fill in missing fields",
          "Write results back",
        ],
      },
      {
        title: "Your team sets",
        items: [
          "Which tables agents can use",
          "Which fields matter",
          "Which steps wait for approval",
        ],
      },
    ],
  },
  steps: {
    heading: ["From scattered details", "to a shared record"],
    body: "Start with one table your team already keeps by hand.",
    items: [
      {
        title: "Import.",
        body: "Bring in a CSV or create a table from scratch.",
      },
      {
        title: "Shape.",
        body: "Choose the fields and the type of value each one holds.",
      },
      {
        title: "Connect.",
        body: "Let workflows and agents read and update the records.",
      },
      {
        title: "Maintain.",
        body: "Check new rows and fix gaps as the work moves.",
      },
    ],
  },
  faqTopic: "about databases",
  faqs: [
    {
      question: "Can I import a spreadsheet?",
      answer:
        "Yes. Import a CSV, check the field types, and the rows become records your team and workflows can use.",
    },
    {
      question: "Can agents edit my records?",
      answer:
        "Yes, when you give them access to the table. Add a review step in the workflow for changes that need a second look.",
    },
    {
      question: "How is a table different from a file?",
      answer:
        "A file is something you read as a whole. A table holds separate records with named fields, so people and agents can find, filter, and update one row at a time.",
    },
    {
      question: "Can I limit who sees a table?",
      answer:
        "Yes. A table stays with its owner and workspace, and you choose where agents can use it.",
    },
  ],
  closing: "Give your team one version of the facts.",
};
