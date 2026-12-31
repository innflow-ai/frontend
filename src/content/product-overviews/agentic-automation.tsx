import {
  Card,
  Chat,
  Flow,
  Note,
  Pair,
  Rows,
  Stack,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const agenticAutomationOverview: ProductOverview = {
  path: "/platform/agentic-automation",
  name: "Agentic Automation",
  wash: "#ffe5d1",
  title: "Automation that knows when to ask.",
  description:
    "Combine fixed steps, agent reasoning, and human decisions in one process, so routine work moves and unusual cases reach the right person.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Explore Flows", href: "/features/workflows" },
  hero: (
    <Pair>
      <Card title="Incoming requests" subtitle="This morning" width={400}>
        <Rows
          items={[
            ["Email", "Invoice question", "Routine", "good"],
            ["Email", "Change of address", "Routine", "good"],
            ["Email", "Disputed charge", "Unusual", "warn"],
            ["Email", "Copy of receipt", "Routine", "good"],
          ]}
        />
      </Card>
      <Stack>
        <Card title="Handled automatically" subtitle="3 requests" width={480}>
          <Rows
            items={[
              ["@acorn", "Quinn replied with sources", "Done", "good"],
              ["Database", "Records updated", "Done", "good"],
            ]}
          />
        </Card>
        <Card title="Sent to Maya" subtitle="1 request" width={480}>
          <Rows
            items={[
              ["~Maya", "Disputed charge, history attached", "Decide", "warn"],
            ]}
          />
        </Card>
      </Stack>
    </Pair>
  ),
  story: {
    title: "Start with work as it arrives.",
    body: "Emails, forms, and notes rarely follow one format. An agent can read them, find what is missing, and choose the next step.",
    demo: (
      <Card title="New email" subtitle="From Atlas" icon="Email" width={430}>
        <Note>
          Hi, can you resend the March invoice? Our new address is below.
        </Note>
        <Rows
          items={[
            ["CreditCard", "Resend invoice", "Found", "good"],
            ["Home", "Update address", "Found", "good"],
            ["User", "Contact name", "Missing", "warn"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Plan the steps. Leave room for judgment.",
    body: "Use rules where the answer is known, reasoning where it depends, and approval where it matters.",
    demo: (
      <Flow
        items={[
          ["Zap", "Rule", "Request arrives"],
          ["@leaf", "Reasoning", "Read and classify", "info"],
          ["Share", "Rule", "Route by type"],
          ["~Maya", "Approval", "Refund over limit", "warn"],
          ["CheckCircle", "Done", "Reply sent", "good"],
        ]}
      />
    ),
  },
  grid: {
    title: "Built for work that does not follow a script.",
    body: "Keep the process predictable while the details change.",
    cards: [
      {
        title: "Handle missing information",
        body: "Ask a focused question instead of guessing.",
        demo: (
          <Card width={420}>
            <Chat
              items={[
                [
                  "@acorn",
                  "I have the invoice, but no contact name. Who should receive it?",
                ],
                ["~Sam", "Send it to Priya in finance.", "info"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Route the exceptions",
        body: "Send unusual cases to the person who can decide.",
        demo: (
          <Card title="Routing" width={380}>
            <Rows
              items={[
                ["CreditCard", "Billing", "Leo", "text"],
                ["NoteText", "Contracts", "Maya", "text"],
                ["ExclamationTriangle", "Not sure", "Ask the channel", "warn"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Act in your other tools",
        body: "Update the record, send the message, and save the file.",
        demo: (
          <Card title="Actions this run" width={380}>
            <Rows
              items={[
                ["#gmail", "Reply sent", "Done", "good"],
                ["#hubspot", "Contact updated", "Done", "good"],
                ["#google-drive", "Invoice saved", "Done", "good"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Recover from a stop",
        body: "Retry a slow step, or hand it over with the reason attached.",
        demo: (
          <Card title="Update contact" subtitle="Second attempt" width={380}>
            <Rows
              items={[
                ["Refresh", "The CRM took too long", "Retrying", "info"],
                ["User", "Then hand over to", "Leo", "text"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Automate the routine. Keep the decision.",
    columns: [
      {
        title: "Agents carry",
        items: ["Reading and sorting", "Drafting and updating", "Following up"],
      },
      {
        title: "People keep",
        items: ["Unusual cases", "Sensitive replies", "Final approval"],
      },
    ],
  },
  steps: {
    heading: ["Build an automation", "you can trust"],
    body: "Begin with one recurring request and widen from there.",
    items: [
      {
        title: "Choose the work.",
        body: "Pick a task with a clear start and a clear result.",
      },
      {
        title: "Set the path.",
        body: "Add the rules, the agent steps, and the review points.",
      },
      {
        title: "Try the edges.",
        body: "Test with incomplete and unusual requests.",
      },
      { title: "Expand.", body: "Add volume once the results hold up." },
    ],
  },
  faqTopic: "about agentic automation",
  faqs: [
    {
      question: "How is this different from regular automation?",
      answer:
        "Regular automation follows fixed rules. Agentic automation can also read context, choose between paths, and ask a person when the rules do not cover the case.",
    },
    {
      question: "When does an agent ask for help?",
      answer:
        "When information is missing, when a request does not fit the path, or when it reaches a step you marked for approval.",
    },
    {
      question: "Can I approve every action at first?",
      answer:
        "Yes. Start with an approval on each step, then remove the ones your team no longer needs.",
    },
    {
      question: "What happens when a step fails?",
      answer:
        "The run shows which step stopped and why. Fix the cause, then run it again or hand the work to a person.",
    },
  ],
  closing: "Hand off the routine. Hold on to the judgment.",
};
