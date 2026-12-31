import Image from "next/image";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import * as icons from "@/components/icons/mage";
import styles from "./demo.module.css";

/** Static product illustrations for the product overview pages. */

const agents = {
  leaf: { art: "leaf-green", name: "Research agent" },
  droplet: { art: "droplet-indigo", name: "Planning agent" },
  cloud: { art: "cloud-teal", name: "Coordinator" },
  berry: { art: "berry-rose", name: "Report agent" },
  acorn: { art: "acorn-sky", name: "Quinn" },
  head: { art: "head-sky", name: "Innflow" },
  amber: { art: "cloud-amber", name: "Reviewer" },
} as const;

const logos = {
  gmail: "/integrations/gmail.svg",
  "google-drive": "/integrations/google-drive.svg",
  "google-sheets": "/integrations/google-sheets.svg",
  notion: "/integrations/notion.svg",
  sharepoint: "/integrations/sharepoint.svg",
  slack: "/integrations/slack.svg",
  hubspot: "/brand/navigation/menu/solutions-hubspot.png",
  openai: "/brand/navigation/menu/models-openai.png",
  anthropic: "/brand/navigation/menu/models-anthropic.png",
  google: "/brand/navigation/menu/models-google.png",
} as const;

const people = {
  Maya: "#e9b89a",
  Sam: "#9db7e0",
  Leo: "#b5cfa0",
  Ana: "#d9b3dd",
} as const;

export type IconMark = keyof typeof icons;
/** An interface icon, `@agent`, `#logo`, or `~Person`. */
export type MarkName =
  | IconMark
  | `@${keyof typeof agents}`
  | `#${keyof typeof logos}`
  | `~${keyof typeof people}`;
type Speaker = `@${keyof typeof agents}` | `~${keyof typeof people}`;
type Tone = "good" | "info" | "warn" | "bad" | "neutral";
type Status = [label: string, tone: Tone];

export function Mark({ name, size = 20 }: { name: MarkName; size?: number }) {
  if (name.startsWith("@")) {
    const agent = agents[name.slice(1) as keyof typeof agents];
    return (
      <Image
        className={styles.mark}
        src={`/brand/agents/circular/${agent.art}.svg`}
        alt=""
        width={size + 6}
        height={size + 6}
        style={{ width: size + 6, height: size + 6 }}
        unoptimized
      />
    );
  }
  if (name.startsWith("#")) {
    return (
      <Image
        className={styles.mark}
        src={logos[name.slice(1) as keyof typeof logos]}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size }}
        unoptimized
      />
    );
  }
  if (name.startsWith("~")) {
    const person = name.slice(1) as keyof typeof people;
    return (
      <span
        className={styles.person}
        style={{
          width: size + 6,
          height: size + 6,
          background: people[person],
        }}
      >
        {person[0]}
      </span>
    );
  }
  const Icon = icons[name as IconMark];
  return <Icon size={size} color="#3f4650" />;
}

function Chip({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className={styles.chip} data-tone={tone}>
      {label}
    </span>
  );
}

export function Card({
  title,
  subtitle,
  icon,
  status,
  width = 420,
  children,
}: {
  title?: string;
  subtitle?: string;
  icon?: MarkName;
  status?: Status;
  width?: number;
  children?: ReactNode;
}) {
  return (
    <div className={styles.card} style={{ width }}>
      {title ? (
        <div className={styles.cardHead}>
          <div className={styles.cardTitle}>
            {icon ? <Mark name={icon} /> : null}
            <strong>{title}</strong>
            {status ? (
              <span className={styles.end}>
                <Chip label={status[0]} tone={status[1]} />
              </span>
            ) : null}
          </div>
          {subtitle ? <small>{subtitle}</small> : null}
        </div>
      ) : null}
      <div className={styles.cardBody}>{children}</div>
    </div>
  );
}

type Row = [
  icon: MarkName,
  label: string,
  value?: string,
  /** `text` renders the value without a chip. `selected` highlights the row. */
  tone?: Tone | "text" | "selected",
];

export function Rows({ items }: { items: Row[] }) {
  return (
    <div className={styles.rows}>
      {items.map(([icon, label, value, tone = "neutral"]) => (
        <div
          className={styles.row}
          data-selected={tone === "selected" || undefined}
          key={`${icon}-${label}`}
        >
          <Mark name={icon} />
          <span className={styles.rowLabel}>{label}</span>
          {!value ? null : tone === "text" ? (
            <span className={styles.rowText}>{value}</span>
          ) : (
            <Chip label={value} tone={tone === "selected" ? "info" : tone} />
          )}
        </div>
      ))}
    </div>
  );
}

export function Toggles({
  items,
}: {
  items: [icon: MarkName, label: string, on: boolean][];
}) {
  return (
    <div className={styles.rows}>
      {items.map(([icon, label, on]) => (
        <div className={styles.row} key={label}>
          <Mark name={icon} />
          <span className={styles.rowLabel}>{label}</span>
          <span className={styles.toggle} data-on={on} />
        </div>
      ))}
    </div>
  );
}

export function DemoTable({
  headers,
  rows,
  compact = false,
}: {
  headers: string[];
  rows: (string | Status)[][];
  /** Keep only the first and last columns on small screens. */
  compact?: boolean;
}) {
  return (
    <div
      className={styles.table}
      data-compact={compact || undefined}
      style={{ "--columns": headers.length } as CSSProperties}
    >
      <div className={styles.tableHead}>
        {headers.map((header) => (
          <span key={header}>{header}</span>
        ))}
      </div>
      {rows.map((row) => (
        <div className={styles.tableRow} key={String(row[0])}>
          {row.map((cell, index) => (
            <span key={headers[index]}>
              {typeof cell === "string" ? (
                cell
              ) : (
                <Chip label={cell[0]} tone={cell[1]} />
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

type FlowStep = [
  icon: MarkName,
  title: string,
  detail: string,
  tone?: "good" | "info" | "warn",
];

function FlowNode({ step: [icon, title, detail, tone] }: { step: FlowStep }) {
  return (
    <div className={styles.node} data-tone={tone}>
      <Mark name={icon} size={22} />
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
    </div>
  );
}

function Arrow() {
  return (
    <span className={styles.arrow}>
      <icons.ArrowRight size={18} color="#9aa1ab" />
    </span>
  );
}

export function Flow({
  items,
  branches,
}: {
  items: FlowStep[];
  /** Alternative last steps, shown one above the other. */
  branches?: FlowStep[];
}) {
  return (
    <div className={styles.flow}>
      {items.map((step, index) => (
        <Fragment key={`${step[1]}-${step[2]}`}>
          {index > 0 ? <Arrow /> : null}
          <FlowNode step={step} />
        </Fragment>
      ))}
      {branches ? (
        <>
          <Arrow />
          <div className={styles.branches}>
            {branches.map((step) => (
              <FlowNode key={step[1]} step={step} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export function StudioCanvas({
  nodes,
  children,
}: {
  nodes: FlowStep[];
  children: ReactNode;
}) {
  return (
    <div className={styles.studio}>
      <div className={styles.canvas}>
        {nodes.map((step, index) => (
          <Fragment key={step[1]}>
            {index > 0 ? <icons.ArrowDown size={18} color="#9aa1ab" /> : null}
            <FlowNode step={step} />
          </Fragment>
        ))}
      </div>
      <div>{children}</div>
    </div>
  );
}

export function Chat({
  items,
}: {
  items: [from: Speaker, text: string, tone?: "good" | "info"][];
}) {
  return (
    <div className={styles.chat}>
      {items.map(([from, text, tone]) => {
        const name = from.slice(1);
        return (
          <div className={styles.message} key={text}>
            <Mark name={from} size={24} />
            <div>
              <small>
                {from.startsWith("@")
                  ? agents[name as keyof typeof agents].name
                  : name}
              </small>
              <span className={styles.bubble} data-tone={tone}>
                {text}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Bars({
  values,
  labels,
  highlight,
  tall = false,
}: {
  values: number[];
  labels: string[];
  highlight: number;
  tall?: boolean;
}) {
  return (
    <div className={styles.bars} data-tall={tall || undefined}>
      {values.map((value, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed illustration data with repeated labels
        <div key={index}>
          <span className={styles.barTrack}>
            <span
              style={{ height: `${value}%` }}
              data-highlight={index === highlight || undefined}
            />
          </span>
          <small>{labels[index]}</small>
        </div>
      ))}
    </div>
  );
}

export function Trace({
  items,
}: {
  items: [
    label: string,
    start: number,
    width: number,
    tone: Tone,
    value: string,
  ][];
}) {
  return (
    <div className={styles.trace}>
      {items.map(([label, start, width, tone, value]) => (
        <div key={label}>
          <span>{label}</span>
          <span className={styles.traceTrack}>
            <span
              data-tone={tone}
              style={{ marginLeft: `${start}%`, width: `${width}%` }}
            />
          </span>
          <small>{value}</small>
        </div>
      ))}
    </div>
  );
}

export function Diff({ before, after }: { before: string; after: string }) {
  return (
    <div className={styles.diff}>
      <del>{before}</del>
      <ins>{after}</ins>
    </div>
  );
}

export function Buttons({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <div className={styles.buttons}>
      <span className={styles.quietButton}>{secondary}</span>
      <span className={styles.button}>{primary}</span>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div className={styles.note}>{children}</div>;
}

export function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.field}>
      <small>{label}</small>
      <span>{value}</span>
    </div>
  );
}

export function Stats({ items }: { items: [value: string, label: string][] }) {
  return (
    <div className={styles.stats}>
      {items.map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className={styles.chips}>
      {items.map((item) => (
        <Chip key={item} label={item} tone="info" />
      ))}
    </div>
  );
}

export function Pair({
  mobile = "first",
  children,
}: {
  /** Small screens have room for one card. Choose the one that tells the story. */
  mobile?: "first" | "second";
  children: ReactNode;
}) {
  return (
    <div className={styles.pair} data-mobile={mobile}>
      {children}
    </div>
  );
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className={styles.stack}>{children}</div>;
}

export function Window({
  title,
  workspace,
  nav,
  selected,
  status,
  action,
  children,
}: {
  title: string;
  workspace: string;
  nav: [icon: MarkName, label: string][];
  selected: number;
  status?: Status;
  action?: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.window}>
      <div className={styles.sidebar}>
        <div className={styles.workspace}>
          <Image
            src="/brand/innflow-favicon.svg"
            alt=""
            width={22}
            height={22}
            style={{ width: 22, height: 22 }}
            unoptimized
          />
          <strong>{workspace}</strong>
        </div>
        {nav.map(([icon, label], index) => (
          <div
            className={styles.navItem}
            data-selected={index === selected || undefined}
            key={label}
          >
            <Mark name={icon} size={18} />
            {label}
          </div>
        ))}
      </div>
      <div className={styles.windowBody}>
        <div className={styles.windowTop}>
          <strong>{title}</strong>
          <span className={styles.end}>
            {status ? <Chip label={status[0]} tone={status[1]} /> : null}
            {action ? <span className={styles.button}>{action}</span> : null}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Site({
  url,
  tint,
  brand,
  headline,
  body,
  action,
  columns,
  width = 560,
}: {
  url: string;
  tint: string;
  brand: string;
  headline: string;
  body: string;
  action: string;
  columns: string[];
  width?: number;
}) {
  return (
    <div className={styles.site} style={{ width }}>
      <div className={styles.siteBar}>
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className={styles.siteHero} style={{ background: tint }}>
        <div className={styles.siteNav}>
          <strong>{brand}</strong>
          <span>Product</span>
          <span>Pricing</span>
          <span>Contact</span>
        </div>
        <span className={styles.siteHeadline}>{headline}</span>
        <span className={styles.siteCopy}>{body}</span>
        <span className={styles.button}>{action}</span>
      </div>
      <div className={styles.siteColumns}>
        {columns.map((column) => (
          <div key={column}>
            <strong>{column}</strong>
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillCards({
  items,
}: {
  items: [icon: MarkName, title: string, body: string, category: string][];
}) {
  return (
    <div className={styles.skills}>
      {items.map(([icon, title, body, category]) => (
        <div key={title}>
          <Mark name={icon} size={26} />
          <strong>{title}</strong>
          <small>{body}</small>
          <Chip label={category} tone="neutral" />
        </div>
      ))}
    </div>
  );
}

export function Passage({ children }: { children: ReactNode }) {
  return (
    <div className={styles.passage}>
      <i />
      <i />
      <span>{children}</span>
      <i />
      <i />
    </div>
  );
}

export function StyleSwatches() {
  return (
    <div className={styles.swatches}>
      {[
        ["Editorial", "#ffe5d1"],
        ["Product", "#e0e3f4"],
        ["Portfolio", "#e4e9df"],
      ].map(([label, color]) => (
        <div key={label}>
          <span style={{ background: color }}>
            <i />
            <i />
          </span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

export function ScreenPair() {
  return (
    <div className={styles.screens}>
      <div>
        Your week, in one view.
        <i />
        <i />
      </div>
      <div>
        Your week, in one view.
        <i />
        <i />
        <span />
      </div>
    </div>
  );
}

const deployments: {
  icon: IconMark;
  title: string;
  subtitle: string;
  points: string[];
}[] = [
  {
    icon: "Globe",
    title: "Hosted",
    subtitle: "Managed by Innflow",
    points: ["Quick to start", "Updates included", "Standard support"],
  },
  {
    icon: "Lock",
    title: "Private",
    subtitle: "Planned with our team",
    points: ["Separate environment", "Agreed network access", "Named owners"],
  },
  {
    icon: "Server",
    title: "On-premise",
    subtitle: "Planned with our team",
    points: ["Your hardware", "Your maintenance window", "Joint rollout plan"],
  },
];

export function DeploymentCards() {
  return (
    <Pair>
      {deployments.map((option) => (
        <Card key={option.title} width={330}>
          <div className={styles.deployment}>
            <span>
              <Mark name={option.icon} size={26} />
            </span>
            <strong>{option.title}</strong>
            <small>{option.subtitle}</small>
          </div>
          <Rows items={option.points.map((point) => ["Check", point])} />
        </Card>
      ))}
    </Pair>
  );
}
