import {
  Card,
  Chat,
  DemoTable,
  Pair,
  Passage,
  Rows,
  Window,
} from "@/components/product-overview/demo";
import { siteConfig } from "@/config/site";
import type { ProductOverview } from "./types";

export const filesAndDocumentsOverview: ProductOverview = {
  path: "/files-and-documents",
  name: "Files & Documents",
  wash: "#e4e9df",
  title: "Keep every file close to the work.",
  description:
    "Bring uploads, folders, and search into one library, so your team and agents work from the same documents.",
  primary: { label: "Get started", href: siteConfig.signupUrl },
  secondary: { label: "Book a demo", href: siteConfig.demoUrl },
  hero: (
    <Window
      title="All files"
      workspace="Workspace"
      nav={[
        ["Folder", "All files"],
        ["Folder", "Contracts"],
        ["Folder", "Launch"],
        ["Folder", "Project Atlas"],
        ["Folder", "Team resources"],
      ]}
      selected={0}
      action="Upload"
    >
      <DemoTable
        compact
        headers={["Name", "Owner", "Type", "Modified"]}
        rows={[
          ["Project brief.pdf", "Maya Chen", "PDF", "Today"],
          ["Team handbook.pdf", "Leo Park", "PDF", "Today"],
          ["Contacts.csv", "Sam Ortiz", "CSV", "Yesterday"],
          ["Q4 review.pptx", "Ana Silva", "Slides", "Monday"],
          ["Contract draft.pdf", "Maya Chen", "PDF", "Monday"],
        ]}
      />
    </Window>
  ),
  story: {
    title: "Add a file. Use it right away.",
    body: "Drop documents into the shared library and attach them to the task, channel, or agent that needs them.",
    demo: (
      <Card
        title="Upload documents"
        subtitle="Drop files here or choose from your computer"
        icon="Upload"
        width={430}
      >
        <Rows
          items={[
            ["NoteText", "Project brief.pdf", "Added", "good"],
            ["NoteText", "Team handbook.pdf", "Added", "good"],
            ["NoteText", "Contacts.csv", "Uploading", "info"],
          ]}
        />
      </Card>
    ),
  },
  showcase: {
    title: "Find the passage, not just the file.",
    body: "Add documents to a knowledge base, search by meaning, and open the result with its source beside it.",
    demo: (
      <Pair>
        <Card title="Search: renewal terms" subtitle="3 results" width={420}>
          <Rows
            items={[
              ["NoteText", "Contract draft.pdf", "Best match", "selected"],
              ["NoteText", "Team handbook.pdf", "Related", "neutral"],
              ["NoteText", "Atlas call notes.md", "Related", "neutral"],
            ]}
          />
        </Card>
        <Card
          title="Contract draft.pdf"
          subtitle="Matching passage"
          status={["Source", "info"]}
          width={440}
        >
          <Passage>
            The agreement renews each year unless either party gives 60 days’
            notice.
          </Passage>
        </Card>
      </Pair>
    ),
  },
  grid: {
    title: "A library that keeps its context.",
    body: "Know who added a file, when it changed, and where it lives.",
    cards: [
      {
        title: "Keep it organized",
        body: "Group work into folders and search for a file by name.",
        demo: (
          <Card title="Project Atlas" width={400}>
            <Rows
              items={[
                ["Folder", "Contracts", "Folder", "neutral"],
                ["NoteText", "Project brief.pdf", "Today", "text"],
                ["NoteText", "Call notes.md", "Yesterday", "text"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "See the details",
        body: "Check the owner, type, and last change without opening the file.",
        demo: (
          <Card title="Project brief.pdf" width={390}>
            <Rows
              items={[
                ["~Maya", "Owner", "Maya Chen", "text"],
                ["NoteText", "Type", "PDF", "text"],
                ["Clock", "Modified", "Today", "text"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Give agents a source",
        body: "Attach a document so an answer can point back to it.",
        demo: (
          <Card width={420}>
            <Chat
              items={[
                ["~Leo", "What is our travel limit?"],
                ["@head", "$220 per night, from the team handbook.", "good"],
              ]}
            />
          </Card>
        ),
      },
      {
        title: "Bring in connected files",
        body: "Let agents work with documents in the storage tools your team connects.",
        demo: (
          <Card title="Connected storage" width={390}>
            <Rows
              items={[
                ["#google-drive", "Google Drive", "Connected", "good"],
                ["#sharepoint", "SharePoint", "Connected", "good"],
                ["#notion", "Notion", "Connect", "info"],
              ]}
            />
          </Card>
        ),
      },
    ],
  },
  comparison: {
    title: "One library for people and agents.",
    columns: [
      {
        title: "Agents can",
        items: [
          "Search attached files",
          "Point to the source",
          "Save results to a folder",
        ],
      },
      {
        title: "Your team controls",
        items: [
          "Which files go in the library",
          "How folders are organized",
          "Which accounts are connected",
        ],
      },
    ],
  },
  steps: {
    heading: ["From upload", "to useful answer"],
    body: "Files stay organized around the work they support.",
    items: [
      { title: "Add.", body: "Upload a document or connect a storage tool." },
      {
        title: "Organize.",
        body: "Place it in a folder your team will recognize.",
      },
      { title: "Attach.", body: "Link it to a channel, workflow, or agent." },
      {
        title: "Use.",
        body: "Find it again from search or from the task itself.",
      },
    ],
  },
  faqTopic: "about files",
  faqs: [
    {
      question: "Which file types can I upload?",
      answer:
        "The file library holds everyday documents, spreadsheets, images, and text files. For search inside a knowledge base, use PDF, TXT, or Markdown files.",
    },
    {
      question: "Can agents read every file?",
      answer:
        "No. An agent works with the files, knowledge bases, and connected accounts available to it in your workspace.",
    },
    {
      question: "Can I connect Google Drive?",
      answer:
        "Yes. Connect your Google account so agents can work with the documents you give them access to.",
    },
    {
      question: "Who can see our files?",
      answer:
        "The library belongs to your workspace, so its members can open the files in it. Keep anything personal out of the shared library.",
    },
  ],
  closing: "Put your files where the work happens.",
};
