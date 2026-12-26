"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./agent-activity-scene.module.css";
import { useCycleTime } from "./use-cycle-time";

// Rebuilt from the Figma frame "What Innflow is / Light" (1047:3349). Card details
// replay on a 5.6s cycle; the rows drift one three-card cycle every 11.2s.
const CYCLE = 5.6;
const RESET = 5.1;
// The still frame shown when motion is reduced: every card complete.
const SETTLED = 4.5;

type Agent = { name: string; avatar: string };
type CardSpec = {
  id: string;
  agent: Agent;
  render: (t: number) => CardContent;
};
type CardContent = {
  title: string;
  meta?: ReactNode;
  status: ReactNode;
  body: ReactNode;
};

// Names follow Innflow's "<role> Bot" convention; avatars come from the Innflow
// character icon set (Figma Agent_icons, "Light · Circular").
const icon = (name: string) => `/brand/agents/circular/${name}.svg`;
const agents = {
  ap: { name: "AP Bot", avatar: icon("cloud-teal") },
  release: { name: "Release Bot", avatar: icon("droplet-indigo") },
  digest: { name: "Digest Bot", avatar: icon("berry-rose") },
  research: { name: "Research Bot", avatar: icon("leaf-green") },
  launch: { name: "Launch Bot", avatar: icon("acorn-sky") },
  feedback: { name: "Feedback Bot", avatar: icon("cloud-amber") },
  planning: { name: "Planning Bot", avatar: icon("head-indigo") },
  review: { name: "Review Bot", avatar: icon("head-sky") },
  build: { name: "Build Bot", avatar: icon("acorn-green") },
} satisfies Record<string, Agent>;

const between = (t: number, start: number) => t >= start && t < RESET;

function Status({
  done,
  working,
  finished,
}: {
  done: boolean;
  working: string;
  finished: string;
}) {
  return (
    <span className={styles.swap} data-done={done}>
      <span>{working}</span>
      <span>{finished}</span>
    </span>
  );
}

function checklist(
  title: string,
  items: [string, string],
  times: [number, number],
  working: string,
  finished: string,
) {
  return (t: number): CardContent => {
    const done = times.map((time) => between(t, time));
    const count = done.filter(Boolean).length;
    return {
      title,
      meta: `${count}/2`,
      status: <Status done={done[1]} working={working} finished={finished} />,
      body: (
        <ul className={styles.checklist}>
          {items.map((item, index) => (
            <li key={item}>
              <span className={styles.check} data-done={done[index]} />
              {item}
            </li>
          ))}
        </ul>
      ),
    };
  };
}

function tagged(
  rows: [string, string],
  tag: (row: string) => string,
  tone: "success" | "agent",
  times: [number, number],
) {
  return (t: number) => (
    <ul className={styles.rowsList}>
      {rows.map((row, index) => (
        <li key={row}>
          {row}
          <span
            className={styles.tag}
            data-tone={tone}
            data-shown={between(t, times[index])}
          >
            {tag(row)}
          </span>
        </li>
      ))}
    </ul>
  );
}

const plannerTasks = [
  "Create task list",
  "Add interactions",
  "Update app routing",
  "Verify page rendering",
  "Summarize changes",
];
const plannerScroll = [0, 0, -10, -31, -52];

const codeLines = [
  { text: '<section class="tasks">', tone: "tag", start: 0.3 },
  { text: "  <h2>Team tasks</h2>", tone: "plain", start: 1.3 },
  { text: "</section>", tone: "tag", start: 2.3 },
] as const;

const cards: Record<string, CardSpec> = {
  payment: {
    id: "payment",
    agent: agents.ap,
    render: checklist(
      "Payment match",
      ["Match invoice to payment", "Update the ledger"],
      [0.9, 1.9],
      "Matching payments",
      "Ledger updated",
    ),
  },
  release: {
    id: "release",
    agent: agents.release,
    render: checklist(
      "Release schedule",
      ["Confirm release window", "Queue the announcement"],
      [1.4, 2.6],
      "Scheduling release",
      "Release queued",
    ),
  },
  digest: {
    id: "digest",
    agent: agents.digest,
    render: checklist(
      "Weekly digest",
      ["Collect team updates", "Publish the digest"],
      [2.0, 3.2],
      "Preparing digest",
      "Digest posted",
    ),
  },
  sources: {
    id: "sources",
    agent: agents.research,
    render: (t) => ({
      title: "Source check",
      status: "Checking sources",
      body: tagged(
        ["Product guide", "Release notes"],
        () => "Verified",
        "success",
        [0.8, 1.85],
      )(t),
    }),
  },
  launch: {
    id: "launch",
    agent: agents.launch,
    render: (t) => ({
      title: "Launch checklist",
      status: "Assigning owners",
      body: tagged(
        ["Review launch copy", "Schedule kickoff"],
        (row) => (row === "Review launch copy" ? "Maya" : "Luke"),
        "agent",
        [1.2, 2.15],
      )(t),
    }),
  },
  feedback: {
    id: "feedback",
    agent: agents.feedback,
    render: (t) => ({
      title: "Feedback brief",
      meta: "12 customer replies",
      status: "Summarizing feedback",
      body: (
        <div className={styles.brief}>
          <span>Top request</span>
          <strong data-shown={between(t, 1.1)}>A faster approval step</strong>
        </div>
      ),
    }),
  },
  tasks: {
    id: "tasks",
    agent: agents.planning,
    render: (t) => {
      const step = Math.min(4, Math.floor(t));
      return {
        title: "Tasks in progress",
        meta: `${step + 1}/5`,
        status: "Planning tasks",
        body: (
          <div className={styles.viewport}>
            <ul
              className={styles.tasks}
              style={{ "--scroll": plannerScroll[step] } as CSSProperties}
            >
              {plannerTasks.map((task, index) => (
                <li key={task}>
                  <span
                    className={styles.task}
                    data-state={
                      index < step
                        ? "done"
                        : index === step
                          ? "working"
                          : "pending"
                    }
                  />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ),
      };
    },
  },
  review: {
    id: "review",
    agent: agents.review,
    render: (t) => ({
      title: "Index.tsx",
      meta: (
        <span className={styles.diff}>
          <span data-tone="add">+36</span>
          <span data-tone="remove">−9</span>
        </span>
      ),
      status: "Reviewing changes",
      body: (
        <div
          className={styles.code}
          style={
            {
              "--line": t >= RESET ? 0 : t >= 3.45 ? 2 : t >= 1.75 ? 1 : 0,
            } as CSSProperties
          }
        >
          <span className={styles.highlight} />
          <code data-tone="keyword">export function TaskList() {"{"}</code>
          <code>{"  const tasks = useTasks();"}</code>
          <code>{"  return <List data={tasks} />;"}</code>
        </div>
      ),
    }),
  },
  preview: {
    id: "preview",
    agent: agents.build,
    render: (t) => ({
      title: "Preview.html",
      status: "Generating HTML",
      body: (
        <div className={styles.code} data-fading={t >= RESET}>
          {codeLines.map((line) => (
            <code
              key={line.text}
              className={styles.typed}
              data-tone={line.tone}
              data-typed={t >= line.start}
              style={{ "--chars": line.text.length } as CSSProperties}
            >
              {line.text}
            </code>
          ))}
        </div>
      ),
    }),
  },
};

const rows = [
  {
    direction: "left",
    offset: -64,
    cards: [cards.payment, cards.release, cards.digest],
  },
  {
    direction: "right",
    offset: -170,
    cards: [cards.sources, cards.launch, cards.feedback],
  },
  {
    direction: "left",
    offset: -118,
    cards: [cards.tasks, cards.review, cards.preview],
  },
] as const;

// The marks at which any card changes state, in seconds within the cycle.
const MARKS = [
  0,
  0.3,
  0.8,
  0.9,
  1,
  1.1,
  1.2,
  1.3,
  1.4,
  1.75,
  1.85,
  1.9,
  2,
  2.15,
  2.3,
  2.6,
  3,
  3.2,
  3.45,
  4,
  RESET,
];

function ActivityCard({ spec, time }: { spec: CardSpec; time: number }) {
  const content = spec.render(time);
  return (
    <article className={styles.card} data-card={spec.id}>
      <div className={styles.panel}>
        <header className={styles.panelHead}>
          <span className={styles.title}>{content.title}</span>
          {content.meta && <span className={styles.meta}>{content.meta}</span>}
        </header>
        <div className={styles.panelBody}>{content.body}</div>
      </div>
      <footer className={styles.agent}>
        {/* Eager: copies drift into view, so lazy loading would pop in late. */}
        <Image
          src={spec.agent.avatar}
          alt=""
          width={22}
          height={22}
          loading="eager"
        />
        <strong>{spec.agent.name}</strong>
        <span className={styles.status}>{content.status}</span>
      </footer>
    </article>
  );
}

// "open" is the live homepage style, chosen from the light-mode explorations of the
// layered reference style compared at /preview/agent-activity. "current" is the
// earlier closed-panel style.
export const sceneVariants = ["current", "soft", "well", "open"] as const;
export type SceneVariant = (typeof sceneVariants)[number];

export function AgentActivityScene({
  playing,
  reducedMotion,
  variant = "open",
}: {
  playing: boolean;
  reducedMotion: boolean;
  variant?: SceneVariant;
}) {
  const cycleTime = useCycleTime(playing && !reducedMotion, MARKS, CYCLE);
  const time = reducedMotion ? SETTLED : cycleTime;
  return (
    <div
      className={styles.stage}
      data-playing={playing && !reducedMotion}
      data-reduced={reducedMotion}
      data-variant={variant}
      aria-hidden="true"
    >
      <div className={styles.rows}>
        {rows.map((row) => (
          <div
            key={row.cards[0].id}
            className={styles.row}
            data-direction={row.direction}
            style={{ "--offset": row.offset } as CSSProperties}
          >
            <div className={styles.track}>
              {[0, 1, 2].flatMap((copy) =>
                row.cards.map((spec) => (
                  <ActivityCard
                    key={`${copy}-${spec.id}`}
                    spec={spec}
                    time={time}
                  />
                )),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
