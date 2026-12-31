import {
  Buttons,
  Card,
  Chat,
  Diff,
  Field,
  Flow,
  Pair,
  Rows,
  ScreenPair,
  Site,
  StyleSwatches,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const aiWebsiteBuilderOverview: ProductOverview = {
  path: "/features/website",
  name: "AI Website Builder",
  wash: "#d3ede8",
  title: "Describe your site. Shape it together.",
  description:
    "Tell Innflow what the page is for. Get a first version with real sections and copy, then refine it in the same conversation.",
  primary: { label: "Start a website", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Pair mobile="second">
      <Card title="Build with Innflow" icon="@head" width={360}>
        <Chat
          items={[
            [
              "~Maya",
              "A launch page for our scheduling app. Calm, with one clear signup.",
            ],
            [
              "@head",
              "Here is a first version with a hero, three benefits, and a signup form.",
            ],
            ["~Maya", "Make the headline shorter.", "info"],
          ]}
        />
      </Card>
      <Site
        url="tempo.example"
        tint="#dff0ea"
        brand="Tempo"
        headline="A calmer calendar for busy teams."
        body="Plan the week, protect focus time, and share one schedule."
        action="Try Tempo"
        columns={["Plan together", "Protect focus", "Share updates"]}
        width={660}
      />
    </Pair>
  ),
  story: {
    title: "Begin with the goal.",
    body: "Say who the page is for and what they should do next. The first draft starts there, not from a blank screen.",
    demo: (
      <Card title="New website" width={420}>
        <Field label="What is it for?" value="Launch our scheduling app" />
        <Field label="Who is it for?" value="Team leads at small companies" />
        <Field label="What should they do?" value="Start a free trial" />
      </Card>
    ),
  },
  showcase: {
    title: "Edit any section in plain words.",
    body: "Point to a part of the page, say what should change, and review the new version.",
    demo: (
      <Pair>
        <Site
          url="tempo.example"
          tint="#e7edf7"
          brand="Tempo"
          headline="Your week, in one view."
          body="Everything your team planned, in one shared place."
          action="Start free"
          columns={["Meetings", "Focus time", "Deadlines"]}
          width={560}
        />
        <Card title="Hero section" subtitle="Selected" width={360}>
          <Diff
            before="A calmer calendar for busy teams."
            after="Your week, in one view."
          />
          <Buttons primary="Keep change" secondary="Ask again" />
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "From first draft to a page you can share.",
    body: "Structure and copy stay editable, so the site can grow with the work.",
    cards: [
      {
        title: "Choose a direction",
        body: "Describe the look that suits the story you want to tell.",
        demo: <StyleSwatches />,
      },
      {
        title: "Check every screen",
        body: "Ask for a layout that reads well on a laptop and on a phone.",
        demo: <ScreenPair />,
      },
      {
        title: "Approve before it is live",
        body: "Check the account, project, and target before anything is published.",
        demo: (
          <Card title="Review publication" width={390}>
            <Rows
              items={[
                ["Users", "Vercel account", "Tempo team", "text"],
                ["Folder", "Project", "tempo-site", "text"],
                ["Globe", "Target", "Production", "info"],
              ]}
            />
            <Buttons primary="Approve and publish" secondary="Revoke" />
          </Card>
        ),
      },
      {
        title: "Send form replies to a flow",
        body: "Pair the page with an Innflow form, so a signup can start your follow-up.",
        demo: (
          <Flow
            items={[
              ["NoteText", "Signup form", "New reply"],
              ["@acorn", "Qualify", "Agent", "info"],
              ["#slack", "Slack", "Notify team"],
            ]}
          />
        ),
      },
    ],
  },
  comparison: {
    title: "Innflow drafts. You direct.",
    columns: [
      {
        title: "The builder prepares",
        items: [
          "Page structure",
          "First-draft copy",
          "Desktop and phone layouts",
        ],
      },
      {
        title: "You decide",
        items: [
          "The message and brand",
          "What gets published",
          "Where it is hosted",
        ],
      },
    ],
  },
  steps: {
    heading: ["From a sentence", "to a live page"],
    body: "Work in small rounds and keep the version you like.",
    items: [
      {
        title: "Describe.",
        body: "Explain the audience, the offer, and the next step.",
      },
      { title: "Review.", body: "Read the first version as a visitor would." },
      {
        title: "Refine.",
        body: "Change copy, sections, and images in conversation.",
      },
      {
        title: "Publish.",
        body: "Connect your Vercel account and release it once the right person approves.",
      },
    ],
  },
  faqTopic: "about the website builder",
  faqs: [
    {
      question: "Do I need design experience?",
      answer:
        "No. Describe the page and its goal, then adjust the draft in plain words or edit the text directly.",
    },
    {
      question: "Can I edit the copy myself?",
      answer:
        "Yes. Ask for a change in the conversation, or give the exact words you want on the page.",
    },
    {
      question: "Can I use my own domain?",
      answer:
        "Yes, through Vercel. Innflow publishes to the Vercel project you connect, and a production release updates the domains on that project.",
    },
    {
      question: "Can a form start a workflow?",
      answer:
        "Yes. An Innflow form can start a workflow, so a new signup can be checked, recorded, and passed to the right person.",
    },
  ],
  closing: "Turn the idea into a page.",
};
