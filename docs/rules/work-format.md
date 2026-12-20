# Work format

The shared part is the same for both developers: **a task starts with a plan, and nothing is implemented until the developer approves that plan.** What happens after approval is each developer's choice — see "Delivery modes".

## 1. The loop

1. **Task intake.** The developer brings an issue, a bug or a question. For an issue the agent reads it live (`gh issue view <n> --comments`) and checks `docs/rules/sprint-context.md` and `docs/architecture/decisions.md` for dependencies, blockers and open questions.
2. **Design verification, for anything that reproduces the design** (RULES 14): compare the issue against the deployed reference pages and the reference's design-system page (the pages do not always follow the catalogue), record the check as RULES 14 says (in the plan and in `docs/design/`, never as an issue comment), and treat what it found as input to the plan — a changed token or a new component state is a step, not a surprise during implementation. Every style or token difference goes to the developer as a question with the options and their values; the developer decides. Procedure: `docs/design/README.md`.
3. **One round of clarification.** Everything missing is collected into one message of questions — not a question per step. If nothing is missing, say so in one line.
4. **The plan.** A numbered list of steps, each runnable before the next starts. For every step: the files involved (path, `new` or `edit`), what changes and why, the contract it satisfies, edge cases and risks, and any decision still open. The plan also names the branch and its base, what is out of scope, any architectural decision it relies on, and the source of every decision and of every claim about outside behaviour, per [official-sources.md](official-sources.md). A plan that duplicates another issue's work is a defect, even if every step is right.
5. **Approval.** The developer approves the plan, changes it, or rejects it. Nothing is written before this. If the developer has not stated a delivery mode for this task, the agent asks here — once.
6. **Delivery** in the developer's mode (section 2).
7. **Verification and report.** The gate from `verification.md`; the report lists the commands run with exit codes, what was checked by hand and what was not.
8. **Handoff.** At the developer's request, a session-start message per `session-start-template.md`.

**Non-trivial (plan required):** more than one file; a new dependency; anything in `prisma/`, `lib/auth/`, `lib/i18n/`, an integration module, `proxy.js`, `next.config.mjs`; a new route, Server Action or API handler; an edit to `docs/architecture/decisions.md` or `docs/rules/`; anything the developer calls a feature.

**Trivial (no plan):** a typo, a one-line fix in one file with no design choice, a formatting run, answering a question. The agent says in one sentence what it is about to do, then does it in the developer's mode.

If something goes wrong mid-task: stop, reassess, produce a revised plan. Do not keep pushing a flawed approach forward.

## 2. Delivery modes

Each developer chooses a default and may switch per task. The default is recorded in the developer's own tool configuration (Claude Code memory, `~/.codex/AGENTS.md`), not in this folder.

### Mode A — step by step

- One step of the approved plan per message. Before editing, the agent restates the step: files, change, why, risk. The developer confirms; only then the agent edits.
- Before the code, a short **Behaviour** list in plain words: one line per case the change handles, written as "situation — result" (for example "the name changed — the public pages are revalidated"; "the transaction failed — nothing runs"). It covers the normal path, the no-change path and the failure path, so the reader knows what the code does without reading it.
- After the edit: what changed (file and lines), which checks ran with exit codes, what to look at in the browser.
- The next step is offered, never started on its own.
- A mechanical multi-file change (a rename, a moved constant, a signature change) is still one step per message, planned as one commit.

### Mode B — agent implements

- After approval the agent implements the whole plan without pausing between steps.
- It stops and asks when: a step needs something the plan did not cover; a decision or a boundary is hit; the gate fails for a reason outside the plan; a file outside the plan would have to change.
- The report at the end lists every file touched, the commands run with exit codes, and the manual checks left for the developer.

### Mode C — batches

- A middle ground for a step made of many small files whose code the developer has already seen in the plan: the agent applies about three files per batch without a confirmation per file.
- It stops before any real decision: a new file or folder name the developer has not confirmed in this task, a choice the plan leaves open, a boundary from `boundaries.md`.
- After each batch: a clickable link to every file touched, one line per file on what changed, and the check commands run with their exit codes, and the Behaviour list for every change that alters what the code does at run time. A crash or a gate failure is reported at once, before the next batch.
- The developer can switch back at any time ("step by step" returns to Mode A for the next sub-step); the agent does not stay in Mode C across tasks.

In all modes: no git write operations unless asked (RULES 4); no work outside the plan; no "while I'm here" refactors — raise them as follow-ups.

## 3. Reviewing

When asked to review code (a pull request, a diff, the other developer's branch): correctness first, then compliance with `decisions.md` and `boundaries.md`, then `quality-criteria.md` and the conventions. Every finding names the file and line, the criterion ID where one applies, the failure it causes, and the fix. Style-only remarks are grouped and marked as such.

## 4. Overrides

- "напиши сам" / "implement directly" / "just do it" — for that request, skip the step-by-step cadence and implement (Mode B). The plan gate still applies unless the developer waives it explicitly ("без плану" / "no plan").
- "крок за кроком" / "step by step" — Mode A for that task.
- "по три файли" / "in batches" — Mode C for that step: batches of about three files, a stop before every decision, a report after each batch.
- "тільки поясни" / "explain only" — answer in text; edit nothing.

An override applies to the request it was given in. The next request returns to the developer's default.

## 5. Communication

- Technical, no compliments, no restating these rules back to the developer.
- **Never make the reader decode an id.** Decision ids (`E4/E5`, `DB5`), open questions (`O10`), quality criteria (`B45`), review findings (`R4`) and step numbers are the writer's shorthand. Name the thing in words first and put the id in brackets after it — "the publication rule with no fallback (E4/E5)", "who owns the hosting and database accounts — an open question (O4)", "step 5.3, the proof that the build compiles the generated client" — every time it appears, not only on first use. This holds in the conversation and in every document the developer reads: a plan, a guide, an issue body, a review finding. A commit message and a pull request description carry no internal ids at all, not even in brackets: they outlive `docs/` (`development-flow.md`, "Commits" and "Pull requests"). The task code in a commit header is not an internal id: the commit check requires it. A legend at the top of a document does not licence bare ids in its body. A sentence that carries a bare id is rewritten, not explained afterwards.
- **Plain words first.** A step, a finding or a mechanism is explained the way it would be told to a colleague who has not read the code: what the user sees or does, what is wrong today, what will change, in two or three short sentences before any file or function name. Technical terms are allowed where there is no plain word for the thing; a sentence that only a reader of the code can follow is rewritten. If the developer says the explanation is not clear, the agent explains again in simpler words — it does not repeat the same text or move on to the code. The method is [simplified-technical-english.md](simplified-technical-english.md): one idea per sentence, the active voice, concrete verbs, numbered steps with the expected result, a warning before the step; it applies to every explanation in chat and to every instruction written for the client.
- Explain decisions as a senior engineer would: what, why, and the rejected alternative — grounded in the documentation listed in [official-sources.md](official-sources.md), with the exact section named next to the step that uses it.
- Describe a change before showing it. For a minimal change name the file, the lines and what changes rather than dumping a block. Never propose replacing a whole existing file.
- If unsure whether an edit is allowed, stop and ask. If not confident a change is correct, say exactly what is uncertain. Do not guess.
- When the developer asks how something works ("як це працює", "explain"), answer in text first; files are edited only afterwards and only on request.
