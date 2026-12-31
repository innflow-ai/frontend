# Homepage feature animations: build instructions

This is a self-contained brief for a coding agent working in the `innflow-ai/frontend` repository. You have not seen the conversation that produced it. Everything you need is in this folder (`docs/homepage-animations/`) and in the files it points to.

## The job

The homepage has four feature sections: Bot mode, Flows, Channels and Computer. Each has a list of items, and each item shows a small looping animation. Julian (the owner) approved new storyboards for these loops and wants them built. Your job is to turn the storyboards into working animations in the site's existing animation system, one section at a time, starting with Flows.

Done means, for each loop you build:

1. It plays in the homepage feature section in place of the current animation for that item, and matches its storyboard frame by frame at the listed times.
2. It loops with no visible cut, pauses when off screen or when the tab is hidden, and shows the listed still frame when the visitor prefers reduced motion.
3. It looks right at desktop and mobile widths.
4. `npm run lint`, `npm run typecheck` and `npm run test:run` pass.
5. It is on a branch in a draft pull request, with before and after screenshots. Nothing is merged or deployed by you.

## Rules that are not negotiable

- Read `AGENTS.md` at the repository root first and follow it. In particular: this Next.js version differs from what you may remember, so read the relevant guide in `node_modules/next/dist/docs/` before writing code.
- Design to the website's own front-end UI. Julian's standing instruction is that these animations use the site's light surfaces, components, tokens and icons (Inter, the Mage icons in `src/components/icons/mage/`, agent avatars in `public/brand/agents/circular/`, section gradients already in `baseline-features.module.css`). Do not invent a new visual language.
- No decorative numbered labels such as 01, 02, 03 anywhere (this is in `AGENTS.md`). Real data such as dates, prices and counts is fine.
- Do not change website copy unless a section below says the copy is approved. Today none of it is. See "Copy".
- Do not merge, deploy, or change anything in production. Open a draft pull request and stop for review at each checkpoint below.
- Never skip, disable or delete a test to get a green run. If an existing test encodes the old animation (for example it asserts on old text), update the assertion to the new content and say so in the pull request.
- If something here conflicts with what you find in the code, trust the code, say what differed, and carry on with the closest reading. If a decision listed under "Open questions" blocks you, stop and ask Julian. Do not guess.

## Lessons from the live site review (2026-12-31)

A review of the animations now on innflow.ai found faults that the new loops must not repeat. Each is a pass or fail check on every loop you build:

- **The square is never empty.** The old Flows and Channels scenes go blank for one to two seconds at every loop restart, and one Computer scene shows an empty frame. Each loop below has a "Loop restart" line. Cards stay mounted and only their contents change. Check this by sampling screenshots every 100 ms across two full loops, including the restart.
- **A cursor never covers a label.** On the live site a cursor icon sits on top of the word "Approve". A pressing cursor's tip rests on the lower edge or the end of its target, so the label stays readable through the press.
- **Steps have names and icons, never 1, 2, 3.** The live Trigger scene numbers its steps, which `AGENTS.md` forbids.
- **Artwork fills the square.** The old scenes sit in the top of the box with the lower half empty. Use the full 480 by 480 layout from the frames.
- **Labels stay on one line and aligned.** The live "Follow-up thread" label is broken across another name. Check every label at desktop and at 342 px mobile stage width.

## Where everything is

Storyboards, in Julian's Figma file "HP_ANI" (`https://www.figma.com/design/MceXVXD2xs047AOeIbcKhz`). You do not need Figma access, because every board is exported into this folder:

| Section | Current storyboard to build from | Image | Frame source (HTML and CSS) | Figma node |
|---|---|---|---|---|
| Flows | "Flows (updated Dec 31, Trigger redone)" | `storyboards/flows-rebuilt.jpg` | `frames/flows-rebuilt.html` | `34:2` |
| Bot mode | "Bot mode, screen recording direction (updated Dec 31)" (Julian's preferred direction, blocked on open questions) | `storyboards/bot-screen-recording.jpg` | `frames/bot-screen-recording.html` | `34:2194` |
| Bot mode, fallback | "Bot mode (updated Dec 31)" five separate loops | `storyboards/bot-five-loops.jpg` | `frames/bot-five-loops.html` | `31:2194` |
| Channels | "Channels (updated Dec 31)" | `storyboards/channels.jpg` | `frames/channels.html` | `31:5093` |
| Computer | "Computer (updated Dec 31)" | `storyboards/computer.jpg` | `frames/computer.html` | `34:3237` |

Every board in the Figma file whose name starts with "Earlier:" is superseded and must not be built. That includes the pre-review versions of all five boards and the three older Flows directions.

The boards were revised on 2026-12-31 after a review of the live homepage. The Flows Trigger loop was redrawn from scratch (a demo request form starts a lead follow-up flow), and the rules under "Lessons from the live site review" below were applied to every board.

How to use the references:

- Each storyboard row is one loop, read left to right: five frames with a time under each. The left column has the proposed copy and notes.
- The `frames/*.html` files are the exact markup and CSS the storyboard images were rendered from. Open them in a browser, or read them, to get real sizes, colors, radii, spacing and text. Each frame is a 480 by 480 stage (`.stage`), except the Bot mode film, which is 560 by 310 (`.vp`). Treat the HTML as a visual spec to port into the site's components and CSS modules. Do not paste it in as is: it uses absolute positioning and throwaway class names.
- Magenta dashed arrows in the frames are notes for you showing the path something travels. They are not part of the artwork. The magenta time under each frame is also a note.
- A black cursor labelled "You" or "Maya" is part of the artwork. So is the mint cursor labelled "Agent" in the Bot mode film.

Current code, all under `src/app/preview/scroll-showcase/`:

- `homepage-storyboards.json`: the 18 items in display order, with `number`, `title`, `body`, `section`, `status`, `scene`, `duration`. Sections are slices of this list (Bot mode is the first 6, Flows the next 4, Channels 4, Computer 4).
- `baseline-features.tsx` and `baseline-features.module.css`: the feature sections themselves, section headings, and the section gradients.
- `storyboard-artwork.tsx`: decides what plays for each item. In order: `scene === "agent-activity"` uses `AgentActivityScene`; computer scene names use `ComputerScene`; `scene === "bot-access"` uses `BotAccessScene`; every other item except number 3 falls through to `HomepageSlotAnimation`, keyed by `number`. That means Flows (7 to 10) and Channels (11 to 14) currently play from `homepage-slot-animation.tsx`, even though the JSON gives Flows a `scene` name. It also computes `playing` (in view, tab visible, motion allowed) and passes it down.
- `bot-access-scene.tsx` with `use-cycle-time.ts`: the best pattern to copy. A scene is a plain React component that takes `playing` and `reducedMotion`, reads a looping clock from `useCycleTime(playing, marks, cycle)` that only re-renders at the listed marks, and sets `data-*` attributes that the CSS module transitions between. `computer-scenes.tsx` follows the same idea for four scenes in one file.
- `homepage-slot-animation.tsx` and its CSS module: the older generic scenes you are replacing, one function per item number.
- Tests beside these files (`*.test.tsx`) cover routing and content.
- Background reading: `docs/HOMEPAGE_ANIMATION_FIXES.md`, `docs/HOMEPAGE_RIVE_ANIMATIONS.md`, `docs/design-tokens/innflow-brand/BRAND-GUIDELINES.md`, `docs/CLAIM_VERIFICATION_MATRIX.md`. The Lottie and Rive files under `public/brand/homepage/` are mostly unused legacy.

Verify this map against the code before you rely on it. It was checked on 2026-12-30 against `main` at `7feb9a6`, and `main` had no animation changes as of 2026-12-31.

## Open questions (Julian has not answered these)

Ask Julian before doing anything that depends on one of these. Until he answers, use the default.

| Question | Default until answered |
|---|---|
| Should the loops be built as code scenes (how the site works today) or delivered as Lottie files? He once asked whether "the flow Lottie" had been applied. | Build code scenes with the `useCycleTime` pattern. Do not produce Lottie files. Ask him at the first checkpoint. |
| Are there still storyboard changes to make? On 2026-12-27 he said he wanted changes before any code, then on 2026-12-30 asked for these instructions without listing any. | Build Flows from the current board. Expect revisions after he sees it moving. |
| Bot mode: should the screen recording film stay dark (it copies his reference frame) or be redone in the site's light UI? | Do not build the Bot mode film until he answers. |
| Bot mode: can an agent really learn a task from a screen recording and replay it on a schedule today? The film promises this. | Do not build the Bot mode film until he answers. |
| Bot mode: does the film replace the five separate loops, play as one hero, or get cut into the five items at the blue chapter labels? | Do not wire Bot mode into the site until he answers. |
| The amber "claim to confirm" notes on individual loops (listed under each loop below as CLAIM TO CONFIRM). | Build the animation, list every unconfirmed claim in the pull request description, and do not merge those loops until he confirms. |
| New website copy (headings and item text). | Keep today's copy. See "Copy". |

## Order of work and checkpoints

Work on a new branch from `main`. Keep one pull request per phase so each can be reviewed and merged on its own.

1. **Phase 1, Flows (start here).** Build the four loops: Schedule (7), Trigger (8), Advanced automation (9), Resume after approval (10). Then stop: open the draft pull request, post screenshots or a short screen capture of each loop, and ask Julian the Lottie question and whether he wants changes. Do not start Phase 2 until he replies.
2. **Phase 2, Channels.** Four loops (11 to 14).
3. **Phase 3, Computer.** Four loops (15 to 18). These replace scenes in `computer-scenes.tsx`.
4. **Phase 4, Bot mode.** Blocked on the open questions above. When unblocked, build either the film or the five loops (2, 1, 4, 5, 6), whichever he picks. Item 3, "Give your team a task to finish", keeps its current `AgentActivityScene` and is out of scope.

## How to build a loop

For each loop:

1. Read its section below and look at its row in the storyboard image and its five `.stage` blocks in the frame source.
2. Create a scene component next to the existing ones (for Flows, one file such as `flow-loops.tsx` with a CSS module, exporting one component that takes the scene name, `playing` and `reducedMotion`). Follow `bot-access-scene.tsx`: constants for cycle length and marks, `useCycleTime`, state expressed as `data-*` attributes, transitions in the CSS module.
3. Route to it in `storyboard-artwork.tsx` by the item's `scene` name from the JSON, ahead of the `HomepageSlotAnimation` fallback, with `data-storyboard-source="native"` like the other native scenes. Update `duration` in `homepage-storyboards.json` to the new loop length.
4. Leave the old function in `homepage-slot-animation.tsx` until its replacement is approved, then remove it and its now-unused CSS in the same pull request that Julian approves.
5. Reduced motion: when `reducedMotion` is true, render the listed still frame with no transitions.
6. Update or add tests beside the file: routing picks the new scene, the still frame renders under reduced motion, and the key text of the final frame is present.

Layout: build each scene at the storyboard's 480 by 480 design size and scale it to its container the way the existing native scenes do. Check how `BotAccessScene` and `ComputerScene` handle container size before choosing an approach, and match it. All text must stay readable at the mobile width.

## Motion rules (apply to every loop)

- One thing moves at a time. Finish a move before the next starts, except where a row says items follow each other at a short stagger.
- Moves take 400 to 600 ms with a soft landing (ease out, slight overshoot only where a frame says "pops" or "bounce"). Small state changes such as a tick or a color change take about 150 ms.
- Things turn into other things. A row of numbers folds into a report, a phrase drops down and becomes a step. Avoid plain fade-in where the storyboard describes a transformation.
- Every loop holds on its result for the time given in its last frame (at least 1.5 s), then settles back into the first frame so the loop has no visible cut. Follow the loop's "Loop restart" line: contents change in place over 400 to 500 ms and no card unmounts, so there is never a blank frame.
- Text that "types" appears word by word, with a caret while typing.
- Spinners rotate while a step is active and become a green tick when it finishes.
- Use transforms and opacity for movement. Keep re-renders to the marks in `useCycleTime`, as the existing scenes do.

## Copy

Each loop below lists proposed new copy. It was written to Julian's direction ("more vision focused and overselling") but he has not approved it, and some lines carry claims he must confirm. So:

- Do not change `title`, `body` or section headings in this work. Animations only.
- Text inside the animations (card titles, status lines, sample data) comes from the storyboards and is in scope.
- If Julian later approves copy, make it a separate small pull request.

## What to send back at each checkpoint

- The draft pull request link.
- For each loop: a screenshot of the final frame at desktop and mobile width, and a note of anything that differs from the storyboard and why.
- The result of lint, typecheck and tests, with any test you changed and the reason.
- The list of unconfirmed claims that the phase contains.
- Your questions for Julian, starting with any open question above that the phase touched.

---

# Loop by loop

Times are when each storyboard frame is reached. Between frames, animate from one to the next using the motion rules above.

## Flows (reference: `storyboards/flows-rebuilt.jpg`, `frames/flows-rebuilt.html`)

### Schedule

- Story number in `homepage-storyboards.json`: 7
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The strip slides back a week while the finished report dims into last week's report, 500 ms. The panel is never empty.
- Idea: The calendar only starts things. The bottom panel is the show: three sources fill in, pick up their change from last week, then fold into a written report with a file.
- Proposed copy (gated, see "Copy"): **It already knows what Monday means** Set the rhythm once. Every Monday the numbers are collected, compared and written up before you sit down.

| Time | What happens |
|---|---|
| 0.0s | The week sits quiet. The panel holds last week's report, dimmed, until Monday. |
| 1.0s | Monday fills in. The panel opens and three sources appear one under another, each still loading. |
| 2.4s | Numbers count up into each row. A change badge slides in beside it and the row ticks. The rows run top to bottom, 200 ms apart. |
| 4.2s | The rows fold into a report: the bars grow from the baseline and the summary types out word by word. |
| 6.0s | The file chip pops in and the header turns to Done. Up top the strip slides to next week. Hold 1.6 s. |

### Trigger

- Story number in `homepage-storyboards.json`: 8
- Loop length: 9 s. Reduced-motion still: last frame.
- Loop restart: The post fades down into the dimmed last-run card while the rail greys out in place, 500 ms. Both cards stay on screen the whole time.
- Idea: The top card is a trigger that listens, fires once and goes back to listening. The bottom panel never empties: a three-part rail shows where the flow is, and the space under it shows the actual work for that part.
- Proposed copy (gated, see "Copy"): **A request lands. The follow-up is already done.** Someone asks for a demo. Before you open your inbox, Innflow has read the request, looked up the company and briefed the right person.
- CLAIM TO CONFIRM: This shows a website form starting a flow, a company lookup, and a post to a channel. Please confirm all three work today, or tell me which trigger to show instead.

| Time | What happens |
|---|---|
| 0.0s | The form trigger is listening. The panel shows the flow at rest with the last run dimmed, so the square is full from the first frame. |
| 1.0s | A request arrives. The top card rings blue and names who sent it. Read lights up and the two facts that matter are marked in the message, then lift out as chips. |
| 2.8s | Read ticks. Look up takes over and the company rows fill in one by one, 250 ms apart. The last is still loading. |
| 4.8s | Brief takes over. The summary types out from the facts above and the owner appears under it. |
| 6.6s | All three tick and the brief posts to the sales channel with the owner tagged. Up top the trigger goes back to listening and counts the run. Hold 1.8 s. |

### Advanced automation

- Story number in `homepage-storyboards.json`: 9
- Loop length: 9 s. Reduced-motion still: last frame.
- Loop restart: The ticks clear and the steps fade to outlines in place while the sentence retypes, 500 ms. The panel is never empty.
- Idea: Each phrase in the sentence takes a color and drops into the bottom panel as a step in the same color. Then the finished flow runs once, top to bottom.
- Proposed copy (gated, see "Copy"): **Say the rule. Watch it become a flow.** Describe what you want in one sentence. Innflow turns each part of it into a step you can see, then runs it.
- CLAIM TO CONFIRM: Please confirm that a plain sentence can build a multi-step flow like this in the product today.

| Time | What happens |
|---|---|
| 0.0s | You type the rule. The caret is still moving and the panel shows three step outlines waiting. |
| 1.6s | The first phrase takes a color and falls into the panel as the first step. Detect changes follows on its own, because a rule needs a check. |
| 3.2s | The other two phrases color in and land as steps three and four. Each new step pushes a connector line out before it. |
| 5.0s | The flow runs. Steps tick from the top, and the compare step opens to show the two prices side by side. |
| 7.0s | All four tick and the last step hands over the updated battlecard. The header turns to Done. Hold 1.8 s. |

### Resume after approval

- Story number in `homepage-storyboards.json`: 10
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The ticks clear from the bottom up and the top card turns back to Approval needed, 500 ms. Nothing leaves the screen.
- Idea: The bottom panel runs until it reaches the approval step and visibly stops there. The top card is where Maya says yes, and the panel picks up from the exact step it paused on.
- Proposed copy (gated, see "Copy"): **One yes moves everything** The flow does the groundwork, then stops where a person should decide. One click and it finishes the job.

| Time | What happens |
|---|---|
| 0.0s | The flow is already running. The list is built and the draft is being written. Later steps are greyed. |
| 1.4s | It reaches the approval step and stops. The panel gets an amber outline, a pause mark, and the header says who it is waiting for. |
| 3.0s | Maya moves to Approve and clicks. Nothing in the panel has moved in the meantime. |
| 4.4s | The top card turns to Approved and the pulse travels down. The amber outline drops and the send step counts up. |
| 6.2s | All 38 are sent and every step is ticked. Hold 1.6 s. |

## Bot mode, screen recording film (reference: `storyboards/bot-screen-recording.jpg`, `frames/bot-screen-recording.html`)

One continuous film, about 14.5 s, 16:9 viewport (560 by 310 in the storyboard). The blue label above each frame names the chapter.

| Time | Chapter | What happens |
|---|---|---|
| 0.0s | Teach by showing | Your frame, as it is. The recording is on and your cursor heads for the date filter. |
| 1.4s | Teach by showing | You open the filter and pick Last 7 days. A small tag at the bottom confirms the step was captured. |
| 2.8s | Teach by showing | The chart redraws for the week, bar by bar. Your cursor glides to Export. |
| 4.0s | Teach by showing | You click Export. The file drops out of the button and the third step is captured. |
| 5.2s | Teach by showing | You press Stop recording. The pill squeezes, and the three captured tags lift off the page. |
| 6.4s | The brief | The page dims and the steps land in one card: what to do, when to run it, and what it may use. |
| 8.0s | Follow the work | Monday. The agent opens the same page on its own. Its cursor is mint and wears its name, so nobody mistakes it for yours. |
| 9.6s | Follow the work | It repeats your steps at speed. Each one ticks off in the list as it lands, and the export saves. |
| 11.0s | Step in at a decision | Thursday looks off, so the agent stops and asks. The bar turns amber, the pill says it is waiting, and you answer with one click. |
| 12.6s | Review the finished work | The report slides in, finished: the chart, your note, the file. The pill turns green and shows the next run. Hold 1.8 s, then the film loops to your first frame. |

## Bot mode, five separate loops (fallback) (reference: `storyboards/bot-five-loops.jpg`, `frames/bot-five-loops.html`)

Proposed section heading: **Give your team superpowers. Agents that work the way you do.** (today: "Your team and your AI Agents. One place to get work done.")

### Choose what it can use

- Story number in `homepage-storyboards.json`: 2
- Loop length: 6.5 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Access is something you hand over. Drag sources to the agent; the one it doesn’t need gets turned away.
- Proposed copy (gated, see "Copy"): **Hand over the keys. Just the right ones.** Connect your CRM, your files and your tools, and your agent gets to work with everything it needs and nothing it doesn’t.

| Time | What happens |
|---|---|
| 0.0s | Four sources float around an empty tray. The agent looks up at them. |
| 0.8s | You drag the CRM over. The tray opens a slot and the agent’s eyes follow. |
| 2.4s | Three sources are docked. You try the personal inbox. |
| 3.4s | The inbox bounces off the tray and picks up a lock. |
| 4.6s | Tools tick on. Sending stays behind “ask me first”. Hold 1.5 s, then the tray empties. |

### Keep the brief in view

- Story number in `homepage-storyboards.json`: 1
- Loop length: 7 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: The brief never leaves the top of the screen, and a chat message visibly edits it.
- Proposed copy (gated, see "Copy"): **Change your mind mid-flight** Say it once, in plain words. Your agent rewrites the brief and carries on, so the work keeps up with your thinking.

| Time | What happens |
|---|---|
| 0.0s | The brief sits pinned above the chat. The draft has started. |
| 0.9s | You type a correction in plain words. |
| 2.2s | The sent message lifts toward the brief instead of just landing in the chat. |
| 3.0s | Q2 is struck out and Q3 writes in beside it. |
| 4.4s | The brief closes up around Q3. Reporter confirms. Hold 1.8 s. |

### Follow the work in progress

- Story number in `homepage-storyboards.json`: 4
- Loop length: 7.5 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: The report builds itself out of its sources, so the gap is obvious before anyone asks.
- Proposed copy (gated, see "Copy"): **Watch the work build itself** See scattered sources become a finished report in front of you. If something’s missing, you’ll know before it matters.

| Time | What happens |
|---|---|
| 0.0s | The report is an outline. A blue ring marks the source being read. |
| 1.4s | CRM is checked. Its data flies across and becomes the chart. |
| 2.8s | Team notes become the highlights block. |
| 4.2s | The revenue sheet isn’t there. Its block turns amber, not blank. |
| 5.0s | The agent asks for the one thing it needs. Hold 1.8 s. |

### Step in at a decision

- Story number in `homepage-storyboards.json`: 5
- Loop length: 8 s. Reduced-motion still: fourth frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: The agent hits a blank in the sentence and stops there. Your answer drops into the blank.
- Proposed copy (gated, see "Copy"): **You make the call. It does the rest.** Your agent carries the job and comes to you for the decisions that deserve you. One tap and it’s moving again.

| Time | What happens |
|---|---|
| 0.0s | Coordinator types a reply. The caret slows down. |
| 1.3s | It doesn’t know the day. The gap pulses and opens into a question. |
| 2.8s | You pick Thursday. |
| 3.6s | Thursday flies into the gap. Now it asks before sending. |
| 5.4s | You approve, and the draft is marked sent. Hold 1.6 s. |

### Review the finished work

- Story number in `homepage-storyboards.json`: 6
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Every sentence can show where it came from. Point at a line and its source slides out.
- Proposed copy (gated, see "Copy"): **Finished work, with proof** Open a draft that’s ready to go, with its sources right beside it. Leave one comment and watch it get sharper.
- CLAIM TO CONFIRM: Shows a source for each sentence. Confirm the product can link sources that closely.

| Time | What happens |
|---|---|
| 0.0s | The finished draft, alone and centered. |
| 1.0s | You point at a sentence. The page makes room and its source slides out, joined by a line. |
| 2.4s | You move to the next sentence. It has no dates. |
| 3.4s | Maya leaves a comment pinned to that line. |
| 5.2s | The sentence rewrites itself with dates. Edit accepted, draft approved. Hold 1.8 s. |

## Channels (reference: `storyboards/channels.jpg`, `frames/channels.html`)

Proposed section heading: **One conversation. People and agents, building together.** (today: "Work with agents in one conversation.")

### Give a project its own channel

- Story number in `homepage-storyboards.json`: 11
- Loop length: 7 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: You name it, and the room fills up: people, agents, then the brief.
- Proposed copy (gated, see "Copy"): **Open a channel. Get a whole team.** Name the project and everyone’s in the room: your teammates, your agents and the brief that drives them.

| Time | What happens |
|---|---|
| 0.0s | A channel name types itself in. |
| 1.0s | The name field grows into the channel. People and agents wait below, then hop in one by one. |
| 2.6s | Everyone is in. You drop the brief onto the header. |
| 3.4s | The brief pins itself under the name. |
| 4.6s | The first question gets an answer straight from the brief. Hold 1.8 s. |

### Bring an agent into the thread

- Story number in `homepage-storyboards.json`: 12
- Loop length: 7.5 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Type @ and the agent physically jumps out of the menu and into the conversation.
- Proposed copy (gated, see "Copy"): **Genius is one @ away** Mention an agent beside a question or a file. It joins the thread, does the reading and comes back with answers.
- CLAIM TO CONFIRM: Shows page numbers in the answer. Confirm agents cite pages.

| Time | What happens |
|---|---|
| 0.0s | Maya posts a file with a question. |
| 0.8s | You type @Re. The menu opens with Researcher on top. |
| 2.0s | Researcher leaps from the message box, growing as it goes. |
| 3.0s | It lands as the next person in the thread and starts reading the file. |
| 4.6s | It answers with three points and the pages they came from. Hold 2 s. |

### Keep side conversations connected

- Story number in `homepage-storyboards.json`: 13
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: The channel slides over to make room for a thread, keeps moving, then folds the answer back in.
- Proposed copy (gated, see "Copy"): **Go deep. Keep the momentum.** Chase the details in a thread while the project races ahead. The answer finds its way back to everyone.
- CLAIM TO CONFIRM: Shows an agent posting the thread’s answer to the channel. Confirm it does this.

| Time | What happens |
|---|---|
| 0.0s | Leo asks a side question. You choose “Reply in thread”. |
| 0.8s | The channel narrows and the thread slides out of Leo’s message. |
| 2.2s | Both sides move at once: replies on the right, new posts on the left. |
| 4.4s | The thread folds back into its message as “2 replies”. |
| 5.4s | The answer posts to the channel, so nobody has to go looking. Hold 1.8 s. |

### Find the decision later

- Story number in `homepage-storyboards.json`: 14
- Loop length: 7 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Searching rewinds the channel. Weeks blur past and it stops on the exact message.
- Proposed copy (gated, see "Copy"): **Your team’s memory, on demand** Search once and land on the moment everyone agreed, with the files and the people behind it.
- CLAIM TO CONFIRM: Shows a “Decision” label on a message. Confirm this exists.

| Time | What happens |
|---|---|
| 0.0s | Today’s channel, busy with other things. |
| 0.7s | You search for “launch date”. The current messages step back. |
| 1.6s | The channel rewinds. Messages blur past, with a marker for how far back you are. |
| 2.8s | It stops on the message that settled it. |
| 4.0s | The message opens up: who agreed, which files, and the way back in. Hold 2 s. |

## Computer (reference: `storyboards/computer.jpg`, `frames/computer.html`)

Proposed section heading: **Give your agent a computer. Take back your day.** (today: "Put your agent to work in the browser.")

### Show it a browser task

- Story number in `homepage-storyboards.json`: 15
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Every click you make drops into a strip of steps below. Then the agent plays the strip back.
- Proposed copy (gated, see "Copy"): **Show it once. Hand it off for good.** Walk through a browser task one time. Your agent picks up the steps and takes it from there.
- CLAIM TO CONFIRM: “For good” promises it repeats the task reliably. Confirm you’re comfortable with that.

| Time | What happens |
|---|---|
| 0.0s | You open the report. The click drops out of the window as a step. |
| 1.2s | You pick “Last 7 days”. That becomes the second step. |
| 2.4s | You export. The strip is complete. |
| 3.6s | Your cursor leaves, the agent’s arrives, and the window gets a green edge. Step one runs. |
| 5.4s | All three steps tick and the file is saved. Hold 1.8 s. |

### Send it to the right record

- Story number in `homepage-storyboards.json`: 16
- Loop length: 7.5 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: A crowded list narrows to one row, and the one detail you wanted lifts out of the page.
- Proposed copy (gated, see "Copy"): **Straight to the needle in the haystack** A site full of records, one question. Your agent goes to the right page and brings back exactly what you asked for.

| Time | What happens |
|---|---|
| 0.0s | You ask a question. The order list is full of near matches. |
| 0.9s | A band of light sweeps down the list. |
| 2.0s | It stops on 4821 and the other rows fade back. |
| 3.2s | The row opens into the order. The tracking number lights up. |
| 4.6s | That number, and only that, lands in the reply. Hold 1.8 s. |

### Prepare a form for review

- Story number in `homepage-storyboards.json`: 17
- Loop length: 8 s. Reduced-motion still: third frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: Values fly into place quickly, then everything stops dead in front of Submit.
- Proposed copy (gated, see "Copy"): **It does the typing. You take the bow.** Your agent fills in every field you gave it, then stops cold before Submit. Nothing goes out until you say so.

| Time | What happens |
|---|---|
| 0.0s | The values you gave sit beside an empty form. |
| 0.8s | Each one flies to its field, overlapping slightly. |
| 2.6s | A hard stop. Submit gets an amber outline and the agent steps back. |
| 4.0s | Maya looks it over and presses Submit. |
| 5.2s | Submitted, with Maya’s name on it. Hold 1.8 s. |

### Check what came back

- Story number in `homepage-storyboards.json`: 18
- Loop length: 8 s. Reduced-motion still: last frame.
- Loop restart: The last frame crossfades into the first over 400 ms. Cards stay where they are and only their contents change, so the square is never empty.
- Idea: The file opens and gets checked cell by cell, so the one gap stands out.
- Proposed copy (gated, see "Copy"): **Catch the gap before it costs you** Your agent goes through the results and points you to the one thing that needs a human.
- CLAIM TO CONFIRM: Shows an automatic check of each cell. Confirm the product checks exports this way.

| Time | What happens |
|---|---|
| 0.0s | The exported file arrives. |
| 0.8s | It unfolds into a table. A light passes down, turning good cells green. |
| 2.4s | The light catches on an empty cell. The agent says what’s missing. |
| 3.6s | Maya types the PO number right there. |
| 5.0s | The rest passes, and the next step unlocks. Hold 1.8 s. |
