"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { agentAvatars } from "@/config/agent-avatars";
import styles from "./homepage-slot-animation.module.css";

const agentArt = {
  innflow: agentAvatars.innflow,
  researcher: agentAvatars.quinn,
  scheduler: agentAvatars.deploy,
  reporter: agentAvatars.vendor,
  coordinator: agentAvatars.onboarding,
  planner: agentAvatars.inventory,
  computer: agentAvatars.databot,
};

type AgentRole = keyof typeof agentArt;

function Avatar({
  kind = "innflow",
  name,
}: {
  kind?: AgentRole;
  name: string;
}) {
  return (
    <span className={styles.assignee}>
      <Image src={agentArt[kind]} alt="" width={48} height={48} />
      <b>{name}</b>
    </span>
  );
}

function Chip({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "green" | "amber" | "blue";
}) {
  return (
    <span className={styles[`chip${tone[0].toUpperCase()}${tone.slice(1)}`]}>
      {children}
    </span>
  );
}

function Access() {
  return (
    <div className={`${styles.composition} ${styles.access}`}>
      <div className={`${styles.panel} ${styles.accessPanel}`}>
        <header>
          Task access <span>Choose sources</span>
        </header>
        {[
          ["Pipeline CRM", "Allowed"],
          ["Last week's report", "Allowed"],
          ["Shared drive", "Allowed"],
          ["Personal inbox", "Off"],
        ].map(([name, state], index) => (
          <div className={styles.permission} key={name}>
            <span className={styles.sourceGlyph}>
              {["P", "R", "D", "I"][index]}
            </span>
            <span>{name}</span>
            <Chip tone={state === "Off" ? "neutral" : "green"}>{state}</Chip>
            <i className={styles.toggle} data-on={state !== "Off"} />
          </div>
        ))}
      </div>
      <div className={`${styles.panel} ${styles.accessResult}`}>
        <Avatar kind="researcher" name="Researcher" />
        <strong>Access set for this task</strong>
        <span>3 sources available</span>
      </div>
      <Image
        className={styles.cursor}
        src="/preview/homepage/workspace-overview/demos/head-cursor.svg"
        alt=""
        width={48}
        height={48}
      />
    </div>
  );
}

function Brief() {
  return (
    <div className={`${styles.composition} ${styles.brief}`}>
      <article className={`${styles.panel} ${styles.briefCard}`}>
        <div className={styles.pin}>Pinned brief</div>
        <h3>Weekly performance review</h3>
        <div className={styles.briefInstruction}>
          <p className={`${styles.updateLine} ${styles.updateOriginal}`}>
            Summarize key trends and include the latest notes.
          </p>
          <p className={`${styles.updateLine} ${styles.updateApplied}`}>
            Summarize key trends using the Q3 numbers.
          </p>
        </div>
        <div className={styles.file}>
          ▤ <span>Example report.pdf</span>
          <small>Reference</small>
        </div>
        <footer>
          <span>Deadline</span>
          <b>Friday, 4:00 PM</b>
        </footer>
      </article>
      <div className={`${styles.panel} ${styles.correction}`}>
        <b>Team note</b>
        <p>Use the Q3 numbers</p>
        <span>Just now</span>
      </div>
      <div className={styles.updateToast}>
        Brief updated <b>✓</b>
      </div>
    </div>
  );
}

function Progress() {
  return (
    <div className={`${styles.composition} ${styles.progress}`}>
      <div className={`${styles.panel} ${styles.progressCard}`}>
        <header>
          <Avatar kind="researcher" name="Researcher" />
          <Chip tone="blue">Reviewing sources</Chip>
        </header>
        <h3>Source review</h3>
        {["Pipeline report", "Project notes", "Shared drive"].map(
          (item, index) => (
            <div className={styles.progressRow} key={item}>
              <span className={styles.check} data-step={index} />
              <b>{item}</b>
              <small>{index === 2 ? "Still needed" : "Checked"}</small>
            </div>
          ),
        )}
        <div className={styles.progressTrack}>
          <i />
        </div>
      </div>
      <Chip tone="amber">Still needed · 1</Chip>
    </div>
  );
}

function Approval() {
  return (
    <div className={`${styles.composition} ${styles.approval}`}>
      <div className={styles.pausedAgent}>
        <Avatar kind="coordinator" name="Coordinator" />
        <Chip tone="amber">Paused for review</Chip>
      </div>
      <article className={`${styles.panel} ${styles.question}`}>
        <small>Needs your decision</small>
        <h3>Send the reply to the vendor?</h3>
        <p>Review the draft before it goes out.</p>
        <div className={styles.actions}>
          <button type="button">Ask for detail</button>
          <button type="button" className={styles.approve}>
            Approve
          </button>
        </div>
        <span className={styles.approved}>
          Approved <b>✓</b>
        </span>
        <Image
          className={styles.cursor}
          src="/preview/homepage/workspace-overview/demos/head-cursor.svg"
          alt=""
          width={48}
          height={48}
        />
      </article>
      <div className={styles.resumeLabel}>Coordinator continues</div>
    </div>
  );
}

function FinishedDraft() {
  return (
    <div className={`${styles.composition} ${styles.finished}`}>
      <article className={`${styles.panel} ${styles.document}`}>
        <header>
          Draft report <Chip tone="blue">Ready to review</Chip>
        </header>
        <h3>Weekly account summary</h3>
        <p>Activity increased across the active projects.</p>
        <p className={styles.highlight}>
          The latest report shows a steady rise in completed work.
        </p>
        <footer>
          <Avatar kind="reporter" name="Reporter" />
        </footer>
      </article>
      <div className={styles.sources}>
        <div className={`${styles.panel} ${styles.sourceCard}`}>
          Source A <b>▤ Project report</b>
        </div>
        <div className={`${styles.panel} ${styles.sourceCard}`}>
          Source B <b>▤ Team notes</b>
        </div>
        <div className={`${styles.panel} ${styles.editCard}`}>
          <b>Suggested edit</b>
          <span>Clarify the reporting period</span>
          <Chip tone="green">Accepted ✓</Chip>
        </div>
      </div>
    </div>
  );
}

function Schedule() {
  return (
    <div className={`${styles.composition} ${styles.schedule}`}>
      <article className={`${styles.panel} ${styles.scheduleCard}`}>
        <header>
          Recurring run <Chip tone="blue">Active</Chip>
        </header>
        <h3>Weekly report</h3>
        <div className={styles.cadence}>
          <span>Every Monday</span>
          <b>9:00 AM</b>
          <i>⌄</i>
        </div>
        <div className={styles.runHistory}>
          <span>Run history</span>
          <div>
            {[0, 1, 2, 3, 4].map((x) => (
              <i key={x} data-run={x} />
            ))}
          </div>
        </div>
        <footer>
          <Avatar kind="scheduler" name="Scheduler" />
          <span>Next run Monday</span>
        </footer>
      </article>
      <div className={styles.calendarStamp}>
        MON<b>9:00</b>
      </div>
    </div>
  );
}

function Trigger() {
  return (
    <div className={`${styles.composition} ${styles.trigger}`}>
      <div className={`${styles.panel} ${styles.eventCard}`}>
        <small>Event detected</small>
        <strong>New form submission</strong>
        <Chip tone="green">Received</Chip>
      </div>
      <div className={styles.flowLine}>
        <i />
      </div>
      <div className={styles.flowSteps}>
        {["Check details", "Create summary", "Notify owner"].map(
          (text, index) => (
            <div
              className={`${styles.panel} ${styles.flowStep}`}
              key={text}
              data-step={index}
            >
              <b>{index + 1}</b>
              {text}
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function Automation() {
  return (
    <div className={`${styles.composition} ${styles.automation}`}>
      <div className={`${styles.panel} ${styles.rule}`}>
        <small>Describe the rule</small>
        <p>When a request is ready, check the details and notify the owner.</p>
        <span className={styles.caret} />
      </div>
      <div className={styles.ruleConnector} />
      <div className={styles.ruleSteps}>
        {["Request ready", "Check details", "Notify owner"].map((text, i) => (
          <div className={`${styles.panel} ${styles.ruleStep}`} key={text}>
            <b>{i === 0 ? "When" : "Then"}</b>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}

function Resume() {
  return (
    <div className={`${styles.composition} ${styles.resume}`}>
      <div className={styles.resumeSteps}>
        <div className={`${styles.panel} ${styles.resumeNode}`}>
          Prepare report
        </div>
        <div className={styles.connector} />
        <div className={`${styles.panel} ${styles.reviewNode}`}>
          <Avatar kind="coordinator" name="Review" />
          <Chip tone="amber">Waiting</Chip>
          <span className={styles.reviewDone}>Approved ✓</span>
        </div>
        <div className={styles.connector} />
        <div
          className={`${styles.panel} ${styles.resumeNode} ${styles.nextNode}`}
        >
          Send summary
        </div>
      </div>
    </div>
  );
}

function ProjectChannel() {
  return (
    <div className={`${styles.composition} ${styles.projectChannel}`}>
      <article className={`${styles.panel} ${styles.channelCard}`}>
        <header>
          <span className={styles.hash}>#</span>
          <b>launch-plan</b>
          <Chip tone="green">Created</Chip>
        </header>
        <p>Project channel</p>
        <div className={styles.memberStack}>
          <Avatar kind="innflow" name="Innflow" />
          <Avatar kind="planner" name="Planner" />
          <Avatar kind="researcher" name="Researcher" />
        </div>
        <div className={styles.file} data-brief>
          ▤ <span>Project brief.pdf</span>
          <small>Pinned</small>
        </div>
      </article>
      <span className={styles.joinNotice}>Members joined</span>
    </div>
  );
}

function Mention() {
  return (
    <div className={`${styles.composition} ${styles.mention}`}>
      <div className={`${styles.panel} ${styles.composer}`}>
        <Avatar kind="planner" name="Planner" />
        <p>Can you summarize this file?</p>
        <div className={styles.mentionText}>@Researcher</div>
        <div className={styles.autocomplete}>
          <Image src={agentArt.researcher} alt="" width={32} height={32} />
          <b>Researcher</b>
          <small>Agent</small>
        </div>
      </div>
      <div className={`${styles.panel} ${styles.reply}`}>
        <Avatar kind="researcher" name="Researcher" />
        <p>Summary is ready.</p>
        <span className={styles.fileChip}>▤ Summary.pdf</span>
      </div>
    </div>
  );
}

function Thread() {
  return (
    <div className={`${styles.composition} ${styles.thread}`}>
      <div className={`${styles.panel} ${styles.mainMessage}`}>
        <Avatar kind="planner" name="Planner" />
        <p>Can we confirm the launch checklist?</p>
        <Chip tone="blue">
          Open thread <span className={styles.replyCount}>1</span>
        </Chip>
      </div>
      <div className={styles.threadBranch} />
      <div className={`${styles.panel} ${styles.threadReply}`}>
        <Avatar kind="coordinator" name="Coordinator" />
        <small>Follow-up thread</small>
        <p>Checklist is ready for review.</p>
        <Chip tone="blue">
          Replies <span className={styles.replyCount}>2</span>
        </Chip>
      </div>
    </div>
  );
}

function DecisionSearch() {
  return (
    <div className={`${styles.composition} ${styles.search}`}>
      <div className={`${styles.panel} ${styles.searchBox}`}>
        <span>⌕</span>
        <div>
          pricing decision
          <i className={styles.searchCaret} />
        </div>
        <kbd>⌘ K</kbd>
      </div>
      <div className={`${styles.panel} ${styles.searchResult}`}>
        <small>Found in launch-plan</small>
        <Avatar kind="coordinator" name="Coordinator" />
        <p>
          <mark>Pricing decision</mark> confirmed in the planning thread.
        </p>
        <div className={styles.file}>
          <span>▤ Pricing notes.pdf</span>
          <span>▤ Launch brief.pdf</span>
        </div>
      </div>
    </div>
  );
}

function BrowserWalkthrough() {
  return (
    <div className={`${styles.composition} ${styles.browser}`}>
      <div className={`${styles.panel} ${styles.browserWindow}`}>
        <header>
          <i />
          <i />
          <i />
          <span>workspace.example / reports</span>
        </header>
        <aside>
          Overview
          <br />
          Reports
          <br />
          <b>Activity</b>
        </aside>
        <section>
          <h3>Activity report</h3>
          <div className={styles.browserFilter}>
            Last 7 days <span>⌄</span>
          </div>
          <div className={styles.browserChart}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <button type="button">Export report</button>
        </section>
      </div>
      <div className={styles.stepChips}>
        <Chip tone="green">
          <Image
            className={styles.stepCheck}
            src="/preview/homepage/workspace-overview/demos/browser-actions-check.svg"
            alt=""
            width={12}
            height={12}
          />
          Page opened
        </Chip>
        <Chip tone="green">
          <Image
            className={styles.stepCheck}
            src="/preview/homepage/workspace-overview/demos/browser-actions-check.svg"
            alt=""
            width={12}
            height={12}
          />
          Filter set
        </Chip>
        <Chip tone="blue">Export learned</Chip>
      </div>
      <Image
        className={styles.cursor}
        src="/preview/homepage/workspace-overview/demos/head-cursor.svg"
        alt=""
        width={48}
        height={48}
      />
    </div>
  );
}

function RecordLookup() {
  return (
    <div className={`${styles.composition} ${styles.record}`}>
      <div className={`${styles.panel} ${styles.browserAddress}`}>
        <span>workspace.example</span>
        <b>/orders</b>
      </div>
      <div className={`${styles.panel} ${styles.recordSearch}`}>
        ⌕ <span>Order 1042</span>
        <i className={styles.searchCaret} />
      </div>
      <article className={`${styles.panel} ${styles.recordCard}`}>
        <small>Order record</small>
        <h3>Order 1042</h3>
        <div>
          Owner <b>Case review</b>
        </div>
        <div>
          Status <b>Ready</b>
        </div>
        <div className={styles.captureLine}>
          Key fields captured <Chip tone="green">Saved</Chip>
        </div>
      </article>
      <div className={`${styles.panel} ${styles.captureCard}`}>
        <Avatar kind="computer" name="Computer" />
        <span>Record details</span>
      </div>
    </div>
  );
}

function FormReview() {
  return (
    <div className={`${styles.composition} ${styles.formReview}`}>
      <article className={`${styles.panel} ${styles.formCard}`}>
        <header>
          Update contact <Chip tone="blue">Draft</Chip>
        </header>
        <div className={styles.field}>
          Name
          <span className={styles.fieldInput}>
            <span className={styles.fieldValue}>Sample contact</span>
          </span>
        </div>
        <div className={styles.field}>
          Email
          <span className={styles.fieldInput}>
            <span className={styles.fieldValue}>team@example.com</span>
          </span>
        </div>
        <div className={`${styles.field} ${styles.categoryField}`}>
          Category
          <span className={`${styles.fieldInput} ${styles.categoryInput}`}>
            <span className={styles.fieldValue}>Project update</span>
            <i className={styles.fieldChevron}>⌄</i>
            <small className={styles.fieldSelected}>Selected ✓</small>
          </span>
        </div>
        <div className={styles.formReady}>Ready for review</div>
        <button type="button" className={styles.sendButton} disabled>
          Send
        </button>
      </article>
      <span className={styles.figmaCursor}>
        <Image
          className={styles.figmaPointer}
          src="/preview/homepage/workspace-overview/demos/browser-actions-cursor.svg"
          alt=""
          width={40}
          height={40}
        />
        <Image
          className={styles.figmaAgent}
          src="/preview/homepage/workspace-overview/demos/browser-actions-agent.svg"
          alt=""
          width={28}
          height={28}
        />
      </span>
    </div>
  );
}

function ExportReview() {
  return (
    <div className={`${styles.composition} ${styles.export}`}>
      <article className={`${styles.panel} ${styles.exportCard}`}>
        <header>
          ▤ Weekly export <small>CSV</small>
        </header>
        {["Report period", "Completion status", "Source notes"].map(
          (item, i) => (
            <div className={styles.exportRow} key={item}>
              <span className={styles.check} data-step={i} />
              {item}
              <b>{["This week", "Complete", "Attached"][i]}</b>
            </div>
          ),
        )}
        <div className={styles.missingField}>
          <span className={styles.fieldStateLabel}>
            <span className={styles.fieldNeedsAttention}>Missing field</span>
            <span className={styles.fieldResolved}>Owner verified</span>
          </span>
          <b>Report owner</b>
          <span className={styles.fieldStatus}>
            <span className={styles.fieldNeedsAttention}>
              <Chip tone="amber">Needs attention</Chip>
            </span>
            <span className={styles.fieldResolved}>
              <Chip tone="green">Owner added ✓</Chip>
            </span>
          </span>
        </div>
      </article>
      <Avatar kind="reporter" name="Reporter" />
    </div>
  );
}

const sceneByNumber: Record<number, () => ReactNode> = {
  1: Brief,
  2: Access,
  4: Progress,
  5: Approval,
  6: FinishedDraft,
  7: Schedule,
  8: Trigger,
  9: Automation,
  10: Resume,
  11: ProjectChannel,
  12: Mention,
  13: Thread,
  14: DecisionSearch,
  15: BrowserWalkthrough,
  16: RecordLookup,
  17: FormReview,
  18: ExportReview,
};

export function HomepageSlotAnimation({
  number,
  playing,
}: {
  number: number;
  playing: boolean;
}) {
  const Scene = sceneByNumber[number] ?? Access;
  return (
    <div
      className={styles.stage}
      data-slot={number}
      data-playing={playing}
      aria-hidden="true"
    >
      <Scene />
    </div>
  );
}
