"use client";

import styles from "./homepage-slot-animation.module.css";

const scenes = [
  [
    "Choose what it can use",
    "Workspace records",
    "Contacts",
    "Allowed",
    "Researcher",
  ],
  [
    "Keep the brief in view",
    "Pinned brief",
    "Include the latest notes",
    "Updated",
    "Planner",
  ],
  [
    "Follow the work in progress",
    "Source review",
    "Project notes",
    "Verified",
    "Researcher",
  ],
  [
    "Step in at a decision",
    "Reply needs review",
    "Approve",
    "Ready to continue",
    "Coordinator",
  ],
  [
    "Review the finished work",
    "Draft report",
    "Source checked",
    "Edits applied",
    "Reporter",
  ],
  ["Schedule", "Weekly report", "Every Monday", "Next run ready", "Scheduler"],
  [
    "Trigger",
    "New request received",
    "Start review",
    "Event detected",
    "Coordinator",
  ],
  [
    "Advanced automation",
    "When a request is ready",
    "Check details",
    "Rule mapped",
    "Planner",
  ],
  [
    "Resume after approval",
    "Review complete",
    "Continue workflow",
    "Approved",
    "Coordinator",
  ],
  [
    "Give a project its own channel",
    "# project-planning",
    "Brief attached",
    "Team joined",
    "Coordinator",
  ],
  [
    "Bring an agent into the thread",
    "@Researcher",
    "Summarize this file",
    "Reply ready",
    "Researcher",
  ],
  [
    "Keep side conversations connected",
    "Main channel",
    "Follow-up thread",
    "3 replies",
    "Planner",
  ],
  [
    "Find the decision later",
    "Search decisions",
    "Launch date confirmed",
    "Source attached",
    "Reporter",
  ],
  [
    "Show it a browser task",
    "Browser walkthrough",
    "Open the dashboard",
    "Step captured",
    "Computer",
  ],
  [
    "Send it to the right record",
    "Support workspace",
    "Ticket 2841",
    "Record opened",
    "Computer",
  ],
  [
    "Prepare a form for review",
    "Update contact",
    "Email verified",
    "Ready for review",
    "Computer",
  ],
  [
    "Check what came back",
    "Completed export",
    "4 fields checked",
    "Review complete",
    "Reporter",
  ],
] as const;

export function HomepageSlotAnimation({
  number,
  playing,
}: {
  number: number;
  playing: boolean;
}) {
  const sceneIndex = number === 1 ? 1 : number - 2;
  const [title, primary, detail, status, agent] =
    scenes[sceneIndex] ?? scenes[0];
  const checklist =
    number === 2 || number === 4 || number === 6 || number === 18;
  return (
    <div
      className={styles.stage}
      aria-hidden="true"
      data-slot={number}
      data-playing={playing}
    >
      <div className={`${styles.card} ${styles.cardBack}`}>
        <div className={styles.backLine} />
        <div className={styles.backLineShort} />
        <div className={styles.backLine} />
      </div>
      <article className={styles.card}>
        <header className={styles.header}>
          <strong>{title}</strong>
          <span className={styles.count}>2/2</span>
        </header>
        <div className={styles.content}>
          <div className={styles.primary}>
            <span className={styles.icon}>{checklist ? "✓" : "✦"}</span>
            <strong>{primary}</strong>
            <span className={styles.pill}>{status}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.check} />
            {detail}
          </div>
          <div className={styles.detail}>
            <span className={styles.check} />
            {number === 6 ? "Next step queued" : "Context kept in view"}
          </div>
          <div className={styles.code}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <footer className={styles.footer}>
          <span className={styles.avatar}>✦</span>
          <strong>{agent}</strong>
          <span className={styles.live}>Working</span>
        </footer>
      </article>
    </div>
  );
}
