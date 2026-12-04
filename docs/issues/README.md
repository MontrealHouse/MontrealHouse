# Backlog — `docs/issues/`

The files in this folder are the GitHub issues, labels and milestones of the repository as they were written and reviewed. Until an issue is created, the file here is the source: edit it freely, the script creates the issue from it. Once an issue exists in GitHub, **GitHub is the source of truth** — read it live with `gh issue view <n> --comments`. When an issue body is rewritten (a scope change during the work), the file here is updated in the same change so the archive matches GitHub. The pull request explains what changed and why (`../rules/development-flow.md`, issue lifecycle).

## Contents

| Path | Content |
| --- | --- |
| `labels.json` | GitHub label names, colours and descriptions — the set the previous project settled on; the script requires every label an issue uses to exist already |
| `milestones.json` | Sprint titles, weeks, due dates and scope descriptions of the four sprints; existing due dates on GitHub are preserved |
| `epics/E1…En.md` | Epic specifications; an epic groups issues and its body holds the checklist (created with the first backlog) |
| `sprint-1/…sprint-N/` | Task specifications; folder and task code preserve their origin, while `milestone` records current placement |
| `issue-writing-template.md` | Required problem/result-led structure and UI wireframes |
| `create-issues.py` | Live identity reconciliation, selected creation and native parent links |
| `created.json` | Script-managed local/live identity map, including manually created issues; never edit by hand (created on the first run) |

## Issue format

Follow [issue-writing-template.md](issue-writing-template.md): **Context → Wireframe (UI tasks) → Scope → Acceptance criteria → Out of scope → Notes**. The opening explains the current problem, its consequence and the completed user/product result. UI issues include route/state diagrams and relevant narrow/error/empty/pending states; an issue wireframe does not replace design verification or admin Figma approval.

Frontmatter records `id`, `title`, current GitHub `labels`, `milestone`, parent `epic`, suggested `assignee`, `estimate`, `depends_on` and named `blocked_by` questions:

```yaml
---
id: S1-01
title: 'feat(design): token layer and global styles'
labels: [design-system, priority:P0]
milestone: 'Sprint 1 — Foundation'
epic: E1
assignee: dev-a
estimate: 2d
depends_on: []
blocked_by: []
---
```

A replaced planning bundle has `status: superseded` and `superseded_by`; it remains in the archive and is never published. A code does not change when its issue moves to another sprint.

The script appends a named metadata footer (`ID`, `Part of`, `Estimate`, `Suggested owner`, `Depends on`, `Blocked by open question`). Once an issue exists, read its live body and comments; update the local copy and live body together for an approved scope change and add the required reason comment. Preserve historical states, assignments and completed work unless explicitly changed.

## MVP boundary

To be written with the first plan: which sprints form the MVP, and which labels (`mvp-deferrable`) mark work that may move after it. The previous project phrased it as "MVP = Sprints 1–3 closed without issues labelled `mvp-deferrable`", a contractual milestone.

## Task codes

**The GitHub number.** Every local file that is on GitHub carries the issue number as `github: N` right after its `id`. A file without the field is not on GitHub. `create-issues.py` writes the field after it creates an issue and on `--sync-registry`, and refuses to run when the field disagrees with the registry or with the issue's ID footer. A task replaced by other tasks before it was ever published keeps its file with `status: superseded` and `superseded_by`, and a note at the top naming the issues that replaced it; the script never publishes it.

The task code ends every commit header and pull request title (`s1-12`, checked by commitlint). **A task's code is the `**ID:**` line of its GitHub body**; the local file, when there is one, carries the same `id`. An issue created directly on GitHub declares its code in its body. **A code is `S<sprint>-<number>`, digits only** — commitlint accepts nothing else; a task split into children gives each child a new number, never a letter. `s0-0` is the code for work without a task.

A new code is the next number after the highest one in use in that sprint — in the issue bodies, in `docs/issues/` and in the commit history. Before creating an issue, check all three:

```bash
gh issue list --state all --limit 200 --json body --jq '.[].body' | grep -oE 'ID:\*\* .S1-[0-9]+' | sort -uV | tail -1
ls docs/issues/sprint-1/
git log --remotes --format=%s | grep -oE 's1-[0-9]+$' | sort -uV | tail -1
```

The task-code validator in `commitlint.config.mjs` accepts a bounded range of sprint numbers (`s[0-4]`: sprint 0 for set-up work, sprints 1–4). Before adding a sprint beyond that range, widen the validator through an approved tooling change first; until then a commit for the new sprint cannot pass.

## Creating issues

```bash
# Read GitHub and preview a sprint's milestone, including moved tasks.
python docs/issues/create-issues.py --repo OWNER/NAME --sprint 1 --dry-run

# Reconcile identities into the script-owned registry without creating issues.
python docs/issues/create-issues.py --repo OWNER/NAME --sync-registry

# Create only an approved selection. Parent epics are resolved across milestones.
python docs/issues/create-issues.py --repo OWNER/NAME --only S1-01 S1-02

# With approved publication, update milestone descriptions while preserving dates.
python docs/issues/create-issues.py --repo OWNER/NAME --sprint 1 --sync-milestones
```

Dry-run reads live GitHub and makes no local or remote writes. Reconciliation uses explicit task IDs, recorded numbers and exact titles; ambiguous identities stop before writing. Superseded files are skipped. The script requires every new issue label to exist already (`gh label create` from `labels.json` first). Existing issue bodies, labels, assignments, status and board state are preserved by the creation command.

Use `--assignees dev-a=<login>,dev-b=<login>` only with confirmed logins. `--start YYYY-MM-DD` assigns due dates only to newly created milestones; it does not silently move current deadlines. `--sync-milestones` updates selected descriptions, not dates. Python 3 and authenticated `gh` with `repo` scope are required; Project work also requires `project` scope.

The script reads the sprint folders listed in its `SPRINT_DIRS` constant and names open questions from its `QUESTION_NAMES` map; both are edited when a sprint or an O-ID is added.

## What the script does not do

- It does not rewrite an existing issue body from a local file. Use a prepared UTF-8 body file with `gh issue edit --body-file`, synchronize both copies and post the approved scope-change reason.
- It does not recreate the Project or reset existing workflow states. Add newly published issues to the board and set their initial status explicitly; preserve existing items.
- It does not invent dependencies, close issues, change due dates or make an implementation/release claim. Native parent links are checked; a child already under another parent is refused rather than moved.

## Review order

1. `epics/` — is the boundary between epics right.
2. `sprint-1/` — development starts here; acceptance criteria must be verifiable.
3. `sprint-2…N` — estimates and the `blocked` / `mvp-deferrable` labels.
4. Remarks as edits in the files; then `--dry-run` and the run.
