"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./computer-scenes.module.css";
import { useCycleTime } from "./use-cycle-time";

// Native Computer stories, adapted from the rough builds in the Figma file
// web_animations (IN-PROGRESS page): Browser actions (84:4146), Password vault
// (96:4146), Secure handoffs (98:4146) and Audit logs (89:4146).

const icon = (name: string) => `/brand/agents/circular/${name}.svg`;
const research = { name: "Research Bot", avatar: icon("leaf-green") };
const support = { name: "Support Bot", avatar: icon("head-sky") };
const ap = { name: "AP Bot", avatar: icon("cloud-teal") };

const on = (t: number, start: number, end = Number.POSITIVE_INFINITY) =>
  t >= start && t < end;

const vars = (values: Record<string, number | string>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [`--${key}`, value]),
  ) as CSSProperties;

function Avatar({ src, size = 18 }: { src: string; size?: number }) {
  return (
    <Image
      className={styles.avatar}
      src={src}
      alt=""
      width={size}
      height={size}
      style={vars({ size })}
    />
  );
}

function Check() {
  return <span className={styles.check} />;
}

function Typed({
  text,
  shown,
  className,
}: {
  text: string;
  shown: boolean;
  className?: string;
}) {
  return (
    <span
      className={`${styles.typed} ${className ?? ""}`}
      data-typed={shown}
      style={vars({ chars: text.length })}
    >
      {text}
    </span>
  );
}

function Chrome({ url, children }: { url: string; children?: ReactNode }) {
  return (
    <div className={styles.chrome}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.url}>{url}</span>
      {children}
    </div>
  );
}

const arrow = (
  <svg viewBox="0 0 20 22" aria-hidden="true">
    <path d="M2 2v15.5l4.4-4.1 3 6.6 2.9-1.3-3-6.5 6.2-.2z" />
  </svg>
);

function Cursor({
  kind,
  label,
  avatar,
  path,
}: {
  kind: "bot" | "person";
  label: string;
  avatar?: string;
  path: string;
}) {
  return (
    <span className={`${styles.cursor} ${styles[path]}`} data-kind={kind}>
      {arrow}
      <span className={styles.tag}>
        {avatar && <Avatar src={avatar} size={14} />}
        {label}
      </span>
    </span>
  );
}

/* Show it a browser task: you demonstrate once, the bot repeats the same steps. */

const DEMO = 5;
const demoSteps = [0, 1.1, 1.9, 2.2, 3, 3.4, 4.5];
const DEMO_MARKS = [...demoSteps, ...demoSteps.map((s) => s + DEMO)];
const deals = [
  ["Northwind renewal", "Proposal", "$18,400"],
  ["Lakeside expansion", "Won", "$9,200"],
  ["Harbor pilot", "Discovery", "$4,600"],
  ["Summit upgrade", "Won", "$12,750"],
] as const;
const ranges = ["All time", "Last 7 days", "Last 30 days"];

function BrowserTaskScene({ t }: { t: number }) {
  const bot = t >= DEMO;
  const local = bot ? t - DEMO : t;
  const menu = on(local, 1.1, 1.9);
  const filtered = on(local, 1.9, 4.5);
  const loading = on(local, 1.9, 2.2);
  const exporting = on(local, 3, 3.4);
  const exported = on(local, 3.4, 4.5);
  return (
    <div className={styles.browser} data-scene="browser-task">
      <Chrome url="app.yourcrm.com/reports">
        <span className={styles.mode} data-bot={bot}>
          <span>
            <i className={styles.rec} />
            Recording your steps
          </span>
          <span>
            <Avatar src={research.avatar} size={14} />
            {research.name} is repeating them
          </span>
        </span>
      </Chrome>
      <div className={styles.sidebar}>
        {[70, 54, 80, 48, 62].map((width) => (
          <i key={width} style={vars({ w: width })} />
        ))}
      </div>
      <strong className={styles.pageTitle}>Weekly pipeline</strong>
      <span className={styles.select} data-open={menu}>
        {filtered ? ranges[1] : ranges[0]}
        <i />
      </span>
      <span
        className={styles.button}
        data-pressed={exporting}
        data-done={exported}
      >
        {exported ? "Exported" : exporting ? "Exporting…" : "Export"}
      </span>
      <ul className={styles.menu} data-open={menu}>
        {ranges.map((range) => (
          <li key={range} data-hover={range === ranges[1] && on(local, 1.6)}>
            {range}
          </li>
        ))}
      </ul>
      <div className={styles.table} data-loading={loading}>
        <div className={styles.thead}>
          <span>Deal</span>
          <span>Stage</span>
          <span>Amount</span>
        </div>
        {deals.map(([deal, stage, amount], index) => (
          <div
            key={deal}
            className={styles.trow}
            data-hidden={filtered && index === 2}
          >
            <span>{deal}</span>
            <span>{stage}</span>
            <span>{amount}</span>
          </div>
        ))}
      </div>
      <span className={styles.toast} data-shown={exported}>
        <Check />
        weekly-pipeline.csv saved
      </span>
      <Cursor kind="person" label="You" path="demoPerson" />
      <Cursor
        kind="bot"
        label={research.name}
        avatar={research.avatar}
        path="demoBot"
      />
    </div>
  );
}

/* Send it to the right record: sign in from the vault, open the record, answer. */

const RECORD_MARKS = [0, 0.4, 1, 1.2, 1.8, 2.4, 2.8, 3.2, 3.8, 4.4, 5, 7.4];
const RECORD_RESET = 7.4;

function RecordScene({ t }: { t: number }) {
  const live = (start: number) => on(t, start, RECORD_RESET);
  const signedIn = live(2.8);
  return (
    <div className={styles.column} data-scene="record">
      <div className={styles.bubble} data-side="person" data-shown={live(0.4)}>
        <span className={styles.initial}>M</span>
        <p>
          Look up order 4821 in the store admin and send me the tracking number.
        </p>
      </div>
      <div className={styles.miniBrowser} data-shown={live(1)}>
        <Chrome
          url={
            signedIn
              ? "admin.store.example/orders"
              : "admin.store.example/login"
          }
        />
        <div className={styles.views}>
          <div className={styles.view} data-shown={!signedIn}>
            <strong>Sign in</strong>
            <div className={styles.field}>
              <span>Email</span>
              <span className={styles.input}>
                <Typed text="ops@yourteam.com" shown={live(1.2)} />
              </span>
            </div>
            <div className={styles.field}>
              <span>Password</span>
              <span className={styles.input}>
                <span className={styles.secret} data-shown={live(1.8)}>
                  ••••••••••
                </span>
                <span className={styles.vault} data-shown={live(1.8)}>
                  <i className={styles.lock} />
                  From your vault
                </span>
              </span>
            </div>
            <span className={styles.signIn} data-pressed={live(2.4)}>
              {live(2.4) ? "Signing in…" : "Sign in"}
            </span>
          </div>
          <div className={styles.view} data-shown={signedIn}>
            <span className={styles.search}>
              <i className={styles.glass} />
              <Typed text="4821" shown={live(3.2)} />
            </span>
            <div className={styles.record} data-shown={live(3.8)}>
              <div className={styles.recordHead}>
                <strong>Order 4821</strong>
                <span className={styles.pill}>Shipped</span>
              </div>
              <dl>
                <div>
                  <dt>Customer</dt>
                  <dd>Lena Ortiz</dd>
                </div>
                <div>
                  <dt>Carrier</dt>
                  <dd>Ground, 2 to 3 days</dd>
                </div>
                <div data-highlight={live(4.4)}>
                  <dt>Tracking</dt>
                  <dd>1Z 84A 9X2 03</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bubble} data-side="bot" data-shown={live(5)}>
        <Avatar src={support.avatar} size={24} />
        <p>
          Order 4821 has shipped. Tracking number <b>1Z 84A 9X2 03</b>.
        </p>
      </div>
    </div>
  );
}

/* Prepare a form for review: the bot fills every field, then stops before Submit. */

const FORM_MARKS = [0, 0.4, 0.6, 1.3, 2, 2.7, 3.4, 5.6, 8.4];
const FORM_RESET = 8.4;
const formFields = [
  ["Vendor", "Northwind Supply"],
  ["Amount", "$2,480.00"],
  ["Due date", "Dec 18, 2026"],
  ["PO number", "PO-1182"],
] as const;

function FormScene({ t }: { t: number }) {
  const live = (start: number) => on(t, start, FORM_RESET);
  const typed = formFields.map((_, index) => live(0.6 + index * 0.7));
  const focus =
    live(0.4) && !live(3.4) ? Math.max(0, typed.lastIndexOf(true)) : -1;
  const waiting = live(3.4);
  const submitted = live(5.6);
  return (
    <div className={styles.browser} data-scene="form">
      <Chrome url="vendors.example.com/payments/new" />
      <strong className={styles.formTitle}>New payment request</strong>
      <div className={styles.form}>
        {formFields.map(([label, value], index) => (
          <div key={label} className={styles.field}>
            <span>{label}</span>
            <span className={styles.input} data-focus={focus === index}>
              <Typed text={value} shown={typed[index]} />
            </span>
          </div>
        ))}
      </div>
      <footer className={styles.formFoot}>
        <Avatar src={ap.avatar} size={20} />
        <span
          className={styles.swap}
          data-step={submitted ? 2 : waiting ? 1 : 0}
        >
          <span>
            <b>{ap.name}</b> is filling the form
          </span>
          <span>
            <b>{ap.name}</b> stopped for your review
          </span>
          <span>
            Submitted by <b>Maya</b>
          </span>
        </span>
        <span
          className={styles.submit}
          data-waiting={waiting && !submitted}
          data-done={submitted}
        >
          {submitted ? "Submitted" : "Submit"}
        </span>
      </footer>
      <Cursor kind="person" label="Maya" path="formPerson" />
    </div>
  );
}

/* Check what came back: every step lands in the session log; a gap gets resolved. */

const LOG_MARKS = [0, 0.6, 1.6, 2.6, 3.6, 4.6, 6.2, 7.2, 9.4];
const LOG_RESET = 9.4;
const ROW = 46;
const logEntries = [
  { text: "Opened the sales dashboard", time: "9:41", at: 0.6 },
  { text: "Signed in, password masked", time: "9:41", at: 1.6 },
  { text: "Filtered to the last 7 days", time: "9:42", at: 2.6 },
  { text: "Exported weekly-pipeline.csv", time: "9:42", at: 3.6 },
  { text: "PO number missing on 1 deal", time: "9:43", at: 4.6, flag: true },
] as const;

function LogScene({ t }: { t: number }) {
  const live = (start: number) => on(t, start, LOG_RESET);
  const count = logEntries.filter((entry) => live(entry.at)).length;
  const resolved = live(6.2);
  const saved = live(7.2);
  return (
    <div className={styles.logCard} data-scene="log">
      <header className={styles.logHead}>
        <span className={styles.recording} data-saved={saved}>
          <i />
          {saved ? "Session saved" : "Recording"}
        </span>
        <span>Weekly pipeline report</span>
      </header>
      <ol className={styles.log} style={vars({ row: ROW })}>
        {logEntries.map((entry, index) => {
          const shown = live(entry.at);
          const age = count - 1 - index;
          const flagged = "flag" in entry;
          return (
            <li
              key={entry.text}
              data-shown={shown}
              data-flag={flagged && !resolved}
              style={vars({ slot: shown ? age : -1, age: Math.max(0, age) })}
            >
              <span
                className={styles.node}
                data-state={flagged ? (resolved ? "ok" : "warn") : "ok"}
              />
              <span className={styles.entry}>
                {flagged && resolved ? "PO number added by Maya" : entry.text}
              </span>
              <time>{entry.time}</time>
            </li>
          );
        })}
      </ol>
      <footer className={styles.logFoot}>
        <Avatar src={research.avatar} size={20} />
        <b>{research.name}</b>
        <span className={styles.swap} data-step={saved ? 1 : 0}>
          <span>Working through the report</span>
          <span>Ready for the next step</span>
        </span>
      </footer>
    </div>
  );
}

const scenes = {
  "browser-task": {
    marks: DEMO_MARKS,
    cycle: 10,
    settled: 4.2,
    Scene: BrowserTaskScene,
  },
  record: { marks: RECORD_MARKS, cycle: 8, settled: 6, Scene: RecordScene },
  "form-review": { marks: FORM_MARKS, cycle: 9, settled: 7, Scene: FormScene },
  "session-log": { marks: LOG_MARKS, cycle: 10, settled: 8, Scene: LogScene },
} as const;

export type ComputerSceneName = keyof typeof scenes;
export const computerSceneNames = Object.keys(scenes) as ComputerSceneName[];

export function isComputerScene(scene: string): scene is ComputerSceneName {
  return scene in scenes;
}

export function ComputerScene({
  scene,
  playing,
  reducedMotion,
}: {
  scene: ComputerSceneName;
  playing: boolean;
  reducedMotion: boolean;
}) {
  const { marks, cycle, settled, Scene } = scenes[scene];
  const live = playing && !reducedMotion;
  const cycleTime = useCycleTime(live, marks, cycle);
  return (
    <div
      className={styles.stage}
      data-playing={live}
      data-reduced={reducedMotion}
      style={vars({ cycle: `${cycle}s` })}
      aria-hidden="true"
    >
      <Scene t={reducedMotion ? settled : cycleTime} />
    </div>
  );
}
