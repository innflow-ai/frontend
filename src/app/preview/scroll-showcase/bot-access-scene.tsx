"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./bot-access-scene.module.css";
import { useCycleTime } from "./use-cycle-time";

// "Choose what it can use": the bot is pointed at the records it needs, one switch
// at a time, then given tools for the task. Sending stays behind an approval.
const CYCLE = 6;
const RESET = 5.4;
const SETTLED = 4.6;

const between = (t: number, start: number) => t >= start && t < RESET;

const glyph = (path: ReactNode) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    {path}
  </svg>
);

const records = [
  {
    name: "Pipeline CRM",
    detail: "Deals and contacts",
    on: 0.7,
    icon: glyph(
      <>
        <ellipse cx="8" cy="4" rx="5" ry="2" />
        <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
      </>,
    ),
  },
  {
    name: "Revenue sheet",
    detail: "Q4 tab only",
    on: 1.3,
    icon: glyph(
      <>
        <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
        <path d="M2.5 6.5h11M2.5 10h11M7 6.5v7" />
      </>,
    ),
  },
  {
    name: "Last week's report",
    detail: "Shared drive",
    on: 1.9,
    icon: glyph(<path d="M4 2.5h5l3 3v8H4zM9 2.5v3h3M6 9h4M6 11.5h4" />),
  },
  {
    name: "Personal inbox",
    detail: "Not needed for this task",
    on: null,
    icon: glyph(
      <>
        <rect x="2.5" y="3.5" width="11" height="9" rx="2" />
        <path d="m3 5 5 4 5-4" />
      </>,
    ),
  },
] as const;

const tools = [
  { name: "Read records", on: 2.6 },
  { name: "Draft report", on: 3.1 },
] as const;

const MARKS = [0, 0.4, 0.7, 1, 1.3, 1.6, 1.9, 2.3, 2.6, 3.1, 3.6, 4.2, RESET];

// Which record row the selection highlight rests on, if any.
function activeRow(t: number) {
  if (t >= 0.4 && t < 1) return 0;
  if (t >= 1 && t < 1.6) return 1;
  if (t >= 1.6 && t < 2.3) return 2;
  return null;
}

export function BotAccessScene({
  playing,
  reducedMotion,
}: {
  playing: boolean;
  reducedMotion: boolean;
}) {
  const cycleTime = useCycleTime(playing && !reducedMotion, MARKS, CYCLE);
  const t = reducedMotion ? SETTLED : cycleTime;
  const enabled = records.filter((r) => r.on !== null && between(t, r.on));
  const row = activeRow(t);
  const ready = between(t, 4.2);

  return (
    <div
      className={styles.stage}
      data-reduced={reducedMotion}
      aria-hidden="true"
    >
      <article className={styles.card}>
        <header className={styles.head}>
          <div>
            <span className={styles.title}>Access for this task</span>
            <span className={styles.subtitle}>Weekly pipeline report</span>
          </div>
          <span className={styles.count}>
            {enabled.length} of {records.length} sources
          </span>
        </header>

        <span className={styles.label}>Records</span>
        <ul
          className={styles.records}
          style={{ "--row": row ?? 0 } as CSSProperties}
        >
          <span className={styles.highlight} data-shown={row !== null} />
          {records.map((record) => {
            const on = record.on !== null && between(t, record.on);
            return (
              <li key={record.name} data-locked={record.on === null}>
                <span className={styles.icon}>{record.icon}</span>
                <span className={styles.name}>
                  {record.name}
                  <small>{record.detail}</small>
                </span>
                {record.on === null ? (
                  <span className={styles.off}>No access</span>
                ) : (
                  <span className={styles.toggle} data-on={on} />
                )}
              </li>
            );
          })}
        </ul>

        <span className={styles.label}>Tools</span>
        <div className={styles.tools}>
          {tools.map((tool) => (
            <span
              key={tool.name}
              className={styles.chip}
              data-on={between(t, tool.on)}
            >
              <span className={styles.tick} />
              {tool.name}
            </span>
          ))}
          <span className={styles.chip} data-on={false}>
            Send email
            <span className={styles.ask} data-shown={between(t, 3.6)}>
              Ask first
            </span>
          </span>
        </div>

        <footer className={styles.agent}>
          <Image
            src="/brand/agents/circular/leaf-green.svg"
            alt=""
            width={20}
            height={20}
          />
          <strong>Research Bot</strong>
          <span className={styles.status} data-done={ready}>
            <span>Choosing access</span>
            <span>Ready to start</span>
          </span>
        </footer>
      </article>
    </div>
  );
}
