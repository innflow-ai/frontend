import {
  Bars,
  Buttons,
  Card,
  DemoTable,
  Field,
  Note,
  Pair,
  Rows,
  Stats,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const evaluationsOverview: ProductOverview = {
  path: "/platform/evaluations",
  name: "Evaluations",
  wash: "#d3ede8",
  title: "Know what good looks like. Then check for it.",
  description:
    "Set clear criteria, compare results with examples your team has reviewed, and see where the work needs attention.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="Invoice checks"
      workspace="Tables"
      nav={[
        ["Database", "Invoice checks"],
        ["Database", "Reply checks"],
        ["Database", "Recap checks"],
        ["Plus", "New table"],
      ]}
      selected={0}
      status={["Example data", "neutral"]}
      action="Add case"
    >
      <Stats
        items={[
          ["24", "Test cases"],
          ["22", "Passed"],
          ["2", "To review"],
        ]}
      />
      <DemoTable
        compact
        headers={["Case", "Expected", "Result", "Check"]}
        rows={[
          ["Invoice 1042", "$4,280.00", "$4,280.00", ["Pass", "good"]],
          ["Invoice 1043", "March 14", "March 14", ["Pass", "good"]],
          ["Invoice 1044", "$918.50", "$981.50", ["Review", "warn"]],
          ["Invoice 1045", "Net 30", "Net 30", ["Pass", "good"]],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Define a correct answer.",
    body: "List the fields, formats, and rules that matter. Each check has a plain meaning, so anyone can read the result.",
    demo: (
      <Card title="Criteria" subtitle="Invoice extraction" width={420}>
        <Rows
          items={[
            ["CreditCard", "Total matches the invoice", "Must pass", "info"],
            ["CalendarCheck", "Due date is valid", "Must pass", "info"],
            ["Link", "Source page is linked", "Nice to have", "neutral"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Follow a wrong answer to its source.",
    body: "Move from the whole task, to the step, to the single field that caused the problem.",
    demo: (
      <Pair>
        <Card title="Task" subtitle="Invoice 1044" width={400}>
          <Rows
            items={[
              ["Email", "Read the email", "Pass", "good"],
              ["NoteText", "Extract the fields", "Review", "selected"],
              ["Database", "Update the record", "Waiting", "neutral"],
            ]}
          />
        </Card>
        <Card
          title="Extract the fields"
          subtitle="One field does not match"
          status={["Review", "warn"]}
          width={420}
        >
          <Field label="Expected total" value="$918.50" />
          <Field label="Extracted total" value="$981.50" />
          <Rows items={[["NoteText", "Invoice 1044.pdf", "Page 1", "info"]]} />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "Tests that match the real work.",
    body: "Use familiar examples, awkward exceptions, and a baseline your team agrees on.",
    cards: [
      {
        title: "Build a useful test set",
        body: "Save real requests with the answers your team approved.",
        demo: (
          <Card title="Test cases" width={370}>
            <Rows
              items={[
                ["CheckCircle", "Standard invoice", "12", "text"],
                ["CheckCircle", "Two currencies", "5", "text"],
                ["ExclamationTriangle", "Missing total", "7", "text"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Compare before and after",
        body: "See what improved and what slipped when instructions change.",
        demo: (
          <Card title="Before and after" subtitle="Example data" width={380}>
            <Bars
              values={[72, 78, 64, 92, 70, 88]}
              labels={["Totals", "", "Dates", "", "Terms", ""]}
              highlight={3}
            />
          </Card>
        ),
      },
      {
        title: "Bring in a reviewer",
        body: "Ask a person to judge the cases a rule cannot.",
        demo: (
          <Card title="Is this summary accurate?" width={400}>
            <Note>Atlas asked to renew for one year at the same price.</Note>
            <Buttons primary="Accurate" secondary="Needs work" />
          </Card>
        ),
      },
      {
        title: "Retest after a change",
        body: "Run the same cases again whenever instructions change.",
        demo: (
          <Card title="When to test again" width={380}>
            <Rows
              items={[
                ["EditPen", "Instructions changed", "Test again", "info"],
                ["Robot", "Model changed", "Test again", "info"],
                ["Inbox", "New kind of request", "Add a case", "neutral"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Evidence first. Confidence second.",
    columns: [
      {
        title: "Evaluations show",
        items: [
          "Which cases passed",
          "Which step went wrong",
          "What changed since last time",
        ],
      },
      {
        title: "Your team defines",
        items: [
          "A correct answer",
          "An acceptable result",
          "When an agent is ready",
        ],
      },
    ],
  },
  steps: {
    heading: ["How to evaluate", "an agent"],
    body: "Start small. Ten good examples are a useful beginning.",
    items: [
      {
        title: "Collect.",
        body: "Gather real requests and their approved answers.",
      },
      {
        title: "Define.",
        body: "Write the checks that make an answer correct.",
      },
      {
        title: "Run.",
        body: "Test the agent and open anything that needs review.",
      },
      {
        title: "Improve.",
        body: "Fix the cause and run the same cases again.",
      },
    ],
  },
  faqTopic: "about evaluations",
  faqs: [
    {
      question: "What can I evaluate?",
      answer:
        "The final result, the individual steps, and specific fields in the output. Your team chooses the checks that matter for the task.",
    },
    {
      question: "How many test cases do I need?",
      answer:
        "Ten good examples are enough to begin. Include a few that went wrong and a few unusual ones, then add more as you find them.",
    },
    {
      question: "Can people score results?",
      answer:
        "Yes. Ask a reviewer to mark each result and write down why. Their notes make the criteria clearer for everyone.",
    },
    {
      question: "When should I run an evaluation?",
      answer:
        "Before you publish an agent, after you change its instructions or model, and whenever a new kind of request appears.",
    },
  ],
  closing: "Check the work before you count on it.",
};
