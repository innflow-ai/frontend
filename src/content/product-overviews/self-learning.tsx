import {
  Bars,
  Buttons,
  Card,
  Chat,
  Diff,
  Note,
  Pair,
  Rows,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const selfLearningOverview: ProductOverview = {
  path: "/platform/self-learning",
  name: "Self Learning",
  wash: "#e4e9df",
  title: "Turn feedback into a better next run.",
  description:
    "When someone corrects an agent, keep the correction, test the change, and let the next task start from what you learned.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "See Agent Memory", href: "/features/agent-memory" },
  hero: (
    <Pair mobile="second">
      <Card
        title="Review"
        subtitle="Friday pipeline recap"
        icon="@berry"
        width={380}
      >
        <Note>Pipeline grew this week, led by Atlas.</Note>
        <Chat
          items={[
            ["~Maya", "Always include the amount and link the source.", "info"],
          ]}
        />
      </Card>
      <Card
        title="Updated instruction"
        subtitle="From Maya’s correction"
        icon="StarsA"
        width={480}
      >
        <Diff
          before="Summarize the biggest changes."
          after="Summarize the biggest changes. Include the amount and link the source."
        />
        <Rows items={[["CheckCircle", "Original case", "Passes", "good"]]} />
        <Buttons primary="Use update" secondary="Not now" />
      </Card>
    </Pair>
  ),
  story: {
    title: "Correct it where you see it.",
    body: "Flag a missed detail or show a better answer beside the result. The reason stays with the task.",
    demo: (
      <Card
        title="What should change?"
        subtitle="Pipeline recap, line 2"
        width={420}
      >
        <Rows
          items={[
            ["Checklist", "Missing information", "Selected", "selected"],
            ["NoteText", "Wrong source"],
            ["EditPen", "Tone or format"],
          ]}
        />
        <Buttons primary="Send feedback" secondary="Cancel" />
      </Card>
    ),
  },
  showcase: {
    title: "Prove the change before you keep it.",
    body: "Run the revised instructions on the original case and on work that was already right.",
    demo: (
      <Pair>
        <Card title="Before" subtitle="Current instructions" width={420}>
          <Rows
            items={[
              ["Multiply", "Pipeline recap", "Missing amount", "bad"],
              ["CheckCircle", "Renewal summary", "Correct", "good"],
              ["Multiply", "Weekly digest", "Missing source", "bad"],
            ]}
          />
        </Card>
        <Card
          title="After"
          subtitle="Updated instructions"
          status={["Ready to review", "info"]}
          width={420}
        >
          <Rows
            items={[
              ["CheckCircle", "Pipeline recap", "Correct", "good"],
              ["CheckCircle", "Renewal summary", "Correct", "good"],
              ["CheckCircle", "Weekly digest", "Correct", "good"],
            ]}
          />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "Improvement your team can inspect.",
    body: "Give every change a reason, an owner, and a result you can compare.",
    cards: [
      {
        title: "Spot the pattern",
        body: "Look for corrections that repeat, so you fix the cause once.",
        demo: (
          <Card title="Notes from reviews" width={380}>
            <Rows
              items={[
                ["NoteText", "Missing source", "6 times", "warn"],
                ["CreditCard", "Amount left out", "4 times", "warn"],
                ["EditPen", "Too long", "2 times", "neutral"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Write down what experts know",
        body: "Turn a rule of thumb into an example an agent can follow.",
        demo: (
          <Card title="Team knowledge" width={400}>
            <Note>
              A renewal within 30 days is urgent. Ask Maya before offering a
              discount.
            </Note>
            <Rows items={[["~Maya", "Added by Maya", "Reviewed", "good"]]} />
          </Card>
        ),
      },
      {
        title: "Agree on each update",
        body: "Ask the owner to review a new instruction before agents use it.",
        demo: (
          <Card title="Waiting for approval" width={390}>
            <Rows
              items={[
                ["@berry", "Report agent", "Include amounts", "text"],
                ["~Leo", "Reviewer", "Leo Park", "text"],
              ]}
            />
            <Buttons primary="Accept" secondary="Decline" />
          </Card>
        ),
      },
      {
        title: "Watch the trend",
        body: "See whether the same corrections still come up.",
        demo: (
          <Card
            title="Corrections each week"
            subtitle="Example data"
            width={380}
          >
            <Bars
              values={[88, 74, 60, 46, 30, 18]}
              labels={["W1", "W2", "W3", "W4", "W5", "W6"]}
              highlight={5}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "Agents do the work. Your team sets the standard.",
    columns: [
      {
        title: "Innflow keeps",
        items: [
          "The request and its result",
          "Feedback on a reply",
          "The skills agents follow",
        ],
      },
      {
        title: "Your team decides",
        items: [
          "Which feedback matters",
          "Whether the test is fair",
          "When the change goes live",
        ],
      },
    ],
  },
  steps: {
    heading: ["From correction", "to better instruction"],
    body: "A steady review habit does more than one big rewrite.",
    items: [
      {
        title: "Capture.",
        body: "Keep the request, the result, and the correction together.",
      },
      { title: "Refine.", body: "Change one instruction at a time." },
      {
        title: "Validate.",
        body: "Compare the new result with cases you trust.",
      },
      { title: "Adopt.", body: "Accept the update and share what changed." },
    ],
  },
  faqTopic: "about self learning",
  faqs: [
    {
      question: "Do agents change their own instructions?",
      answer:
        "No. Your team decides what changes. Use the feedback on a result to update a skill or an instruction, then test it before the next run.",
    },
    {
      question: "How is this different from Agent Memory?",
      answer:
        "Agent Memory carries facts and decisions into later work. Self learning is the habit of improving the instructions and skills behind that work.",
    },
    {
      question: "Can I undo an update?",
      answer:
        "Yes. Keep a copy of the wording you trust, and put it back if the new version does not help.",
    },
    {
      question: "Who should approve a change?",
      answer:
        "The person who owns the result. They know what a good answer looks like and who relies on it.",
    },
  ],
  closing: "Make the next run better than the last.",
};
