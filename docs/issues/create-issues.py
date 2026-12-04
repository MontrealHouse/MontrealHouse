#!/usr/bin/env python3
"""Publish selected issue specifications after reconciling live GitHub identities.

Usage:
  python create-issues.py --dry-run
  python create-issues.py [--repo OWNER/NAME] [--start 2026-09-22]
                          [--assignees dev-a=ghlogin,dev-b=ghlogin] [--sprint N]
                          [--only S4-02 S4-03] [--sync-registry] [--sync-milestones]

Requires authenticated gh access. Dry-run reads GitHub but changes nothing.
Existing issues are discovered by their explicit ID, recorded number or exact
title; ambiguous identities fail before any write. This also imports manually
created issues into created.json through --sync-registry. Superseded files are
never published. Existing issue bodies, labels, status and board state are not
edited by this creation command; synchronize them deliberately with gh instead.

Every published local file carries its GitHub number as `github: N` right after
its `id`. The number is checked against the registry and the live ID footers,
and written back to the file after a creation and by --sync-registry; a file
without the field is not on GitHub.

Select a sprint by milestone, not folder, so moved tasks keep their original
codes. Parent epics are resolved across every sprint. Labels must already exist;
the command never reintroduces legacy labels or rewrites existing epic bodies.
"""

import argparse
import json
import re
import subprocess
import sys
import tempfile
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
CREATED = HERE / "created.json"
SPRINT_DIRS = ["sprint-1", "sprint-2", "sprint-3", "sprint-4", "sprint-5"]
QUESTION_NAMES = {
    # Open questions of docs/architecture/decisions.md, "O<n>": "<short name>".
    # Filled per project; an unknown code is printed as is.
}


def sh(*args, check=True):
    r = subprocess.run(args, capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode != 0:
        sys.exit(f"\nCommand failed: {' '.join(args)}\n{r.stderr.strip()}")
    return r.stdout.strip()


def link_sub_issue(repo, epic_number, child_number):
    """Keep an existing parent; refuse to steal a child from another epic."""
    parent = subprocess.run(
        ["gh", "api", f"repos/{repo}/issues/{child_number}/parent"],
        capture_output=True, text=True, encoding="utf-8",
    )
    if parent.returncode == 0:
        existing = json.loads(parent.stdout)["number"]
        if existing != epic_number:
            sys.exit(f"Issue #{child_number} belongs to #{existing}, not #{epic_number}")
        return
    if "404" not in parent.stderr:
        sys.exit(f"Cannot check parent of #{child_number}: {parent.stderr.strip()}")
    child_id = sh("gh", "api", f"repos/{repo}/issues/{child_number}", "--jq", ".id")
    sh(
        "gh", "api", "-X", "POST", f"repos/{repo}/issues/{epic_number}/sub_issues",
        "-F", f"sub_issue_id={child_id}",
    )



def parse(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", text, re.S)
    if not m:
        sys.exit(f"No frontmatter: {path}")
    # Prettier may wrap a long value onto indented continuation lines and turn
    # double quotes into single ones — join continuations and strip both.
    meta, key = {}, None
    for line in m.group(1).splitlines():
        if line[:1].isspace() and key:
            meta[key] += " " + line.strip()
            continue
        if ":" not in line:
            continue
        key, v = line.split(":", 1)
        key = key.strip()
        meta[key] = v.strip()
    for k, v in meta.items():
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            meta[k] = [x.strip().strip("'\"") for x in v[1:-1].split(",") if x.strip()]
        else:
            meta[k] = v.strip("'\"")
    return meta, m.group(2).strip()


def footer(meta, epic_number=None, specs=None, created=None):
    rows = [("ID", f"`{meta['id']}`")]
    if epic_number:
        rows.append(("Part of", f"#{epic_number}"))
    for key, label in (
        ("estimate", "Estimate"),
        ("assignee", "Suggested owner"),
        ("depends_on", "Depends on"),
        ("blocked_by", "Blocked by open question"),
    ):
        v = meta.get(key)
        if v:
            if isinstance(v, list):
                descriptions = []
                for code in v:
                    if specs and code in specs:
                        title = re.sub(r"^[a-z]+(?:\([^)]*\))?:\s*", "", specs[code][0]["title"])
                    else:
                        title = QUESTION_NAMES.get(code, code)
                    number = f", #{created[code]}" if created and code in created else ""
                    descriptions.append(f"{title} (`{code}`{number})")
                rows.append((label, "; ".join(descriptions)))
            else:
                rows.append((label, f"`{v}`"))
    return "\n\n---\n\n" + "\n".join(f"**{k}:** {v}  " for k, v in rows) + "\n"


def issue_number(url):
    return int(url.rstrip("/").rsplit("/", 1)[-1])


def load_specs():
    paths = sorted((HERE / "epics").glob("E*.md"))
    paths += [p for folder in SPRINT_DIRS for p in sorted((HERE / folder).glob("S*.md"))]
    specs = {}
    for path in paths:
        meta, body = parse(path)
        if meta["id"] in specs:
            sys.exit(f"Duplicate local ID: {meta['id']}")
        specs[meta["id"]] = (meta, body, path)
    return specs


def reconcile(specs, recorded, issues):
    by_number = {issue["number"]: issue for issue in issues}
    by_code, by_title = {}, {}
    for issue in issues:
        by_title.setdefault(issue["title"], []).append(issue["number"])
        match = re.search(r"(?m)^\s*(?:-\s*)?\*\*ID:\*\*\s*`?([ES]\d+(?:-\d+)?)\b", issue["body"])
        if match:
            by_code.setdefault(match[1], []).append(issue["number"])
    result = dict(recorded)
    for code, (meta, _, _) in specs.items():
        candidates = set(by_code.get(code, []))
        if code in recorded:
            if recorded[code] not in by_number:
                sys.exit(f"Recorded {code} points to unavailable #{recorded[code]}")
            candidates.add(recorded[code])
        # Exact titles recover older manually created issues without an ID footer.
        candidates.update(by_title.get(meta["title"], []))
        if meta.get("github"):
            number = int(str(meta["github"]).lstrip("#"))
            if number not in by_number:
                sys.exit(f"{code}: github: {number} is not an issue in this repository")
            candidates.add(number)
        if len(candidates) > 1:
            sys.exit(f"Ambiguous identity for {code}: {sorted(candidates)}")
        if candidates:
            result[code] = candidates.pop()
    reverse = {}
    for code, number in result.items():
        if number in reverse:
            sys.exit(f"#{number} is assigned to both {reverse[number]} and {code}")
        reverse[number] = code
    return result


def save_registry(created):
    # Only this script writes the registry, including identities discovered live.
    temporary = CREATED.with_suffix(".json.tmp")
    temporary.write_text(json.dumps(dict(sorted(created.items())), indent=2) + "\n", encoding="utf-8")
    temporary.replace(CREATED)


def write_github_numbers(specs, created, dry_run=False):
    """Keep `github: N` right after `id` in every local file that is on GitHub."""
    changed = []
    for code, (meta, _, path) in specs.items():
        number = created.get(code)
        if not number or str(meta.get("github", "")).lstrip("#") == str(number):
            continue
        changed.append(code)
        if dry_run:
            continue
        text = path.read_text(encoding="utf-8")
        head, rest = re.match(r"^---\s*\n(.*?)(\n---\s*\n.*)$", text, re.S).groups()
        if re.search(r"(?m)^github:", head):
            head = re.sub(r"(?m)^github:.*$", f"github: {number}", head)
        else:
            head = re.sub(r"(?m)^(id:.*)$", lambda m: f"{m.group(1)}\ngithub: {number}", head, count=1)
        path.write_text(f"---\n{head}{rest}", encoding="utf-8", newline="\n")
    return changed


def create_issue(repo, meta, body, parent, assignees, specs, created):
    # A file preserves real newlines and avoids command-line limits on Windows.
    with tempfile.TemporaryDirectory(prefix="issue-") as directory:
        path = Path(directory) / "body.md"
        path.write_text(body + footer(meta, parent, specs, created), encoding="utf-8", newline="\n")
        args = ["gh", "issue", "create", "--repo", repo, "--title", meta["title"], "--body-file", str(path)]
        for label in meta.get("labels", []):
            args += ["--label", label]
        if meta.get("milestone"):
            args += ["--milestone", meta["milestone"]]
        if meta.get("assignee") in assignees:
            args += ["--assignee", assignees[meta["assignee"]]]
        return issue_number(sh(*args))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo")
    parser.add_argument("--start", help="Date for newly created milestones only")
    parser.add_argument("--assignees", default="")
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--sprint", type=int, choices=[1, 2, 3, 4, 5])
    selection.add_argument("--only", nargs="+", help="Explicit issue/epic codes")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--sync-registry", action="store_true", help="Record discovered issues; do not create any")
    parser.add_argument("--sync-milestones", action="store_true", help="Update descriptions; keep due dates")
    args = parser.parse_args()

    repo = args.repo or sh("gh", "repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner")
    assignees = dict(pair.split("=", 1) for pair in args.assignees.split(",") if "=" in pair)
    specs = load_specs()
    recorded = json.loads(CREATED.read_text(encoding="utf-8")) if CREATED.exists() else {}
    issues = json.loads(sh("gh", "issue", "list", "--repo", repo, "--state", "all", "--limit", "10000",
                           "--json", "number,title,body,state,labels,milestone"))
    created = reconcile(specs, recorded, issues)
    if args.only:
        missing = set(args.only) - specs.keys()
        if missing:
            sys.exit(f"Unknown local IDs: {sorted(missing)}")
        selected = set(args.only)
    elif args.sprint:
        selected = {code for code, (meta, _, _) in specs.items()
                    if meta.get("milestone", "").startswith(f"Sprint {args.sprint} ")}
    else:
        selected = set(specs)
    superseded = {code for code in selected if specs[code][0].get("status") == "superseded"}
    selected -= superseded
    # Include parents from other milestones, even when only Sprint 4 is selected.
    parents = {specs[code][0].get("epic") for code in selected} - {None, ""}
    missing_parents = parents - specs.keys()
    if missing_parents:
        sys.exit(f"Unknown parent epics: {sorted(missing_parents)}")
    selected |= parents

    labels = {label["name"] for label in json.loads(sh("gh", "label", "list", "--repo", repo,
                                                       "--limit", "1000", "--json", "name"))}
    for code in selected:
        if code not in created and not args.sync_registry:
            missing_labels = set(specs[code][0].get("labels", [])) - labels
            if missing_labels:
                sys.exit(f"{code}: labels do not exist on GitHub: {sorted(missing_labels)}")

    milestones = json.loads((HERE / "milestones.json").read_text(encoding="utf-8"))
    live_milestones = {item["title"]: item for item in json.loads(
        sh("gh", "api", f"repos/{repo}/milestones?state=all&per_page=100"))}
    known_titles = {item["title"] for item in milestones} | live_milestones.keys()
    for code in selected:
        title = specs[code][0].get("milestone")
        if title and title not in known_titles:
            sys.exit(f"{code}: unknown milestone {title}")
    start = date.fromisoformat(args.start) if args.start else None

    print(f"Repository: {repo}")
    for code in sorted(superseded):
        print(f"  SKIP {code}: superseded")
    for code in sorted(selected):
        action = f"EXISTS #{created[code]}" if code in created else "CREATE"
        print(f"  {action}: {code} {specs[code][0]['title']}")
    discovered = {code: number for code, number in created.items() if recorded.get(code) != number}
    print(f"Registry identities discovered: {len(discovered)}")

    pending_numbers = write_github_numbers(specs, created, dry_run=True)
    print(f"Local files missing their github number: {len(pending_numbers)} {sorted(pending_numbers)}")

    if args.dry_run:
        print("Dry run: no local or GitHub writes; existing issue bodies and board state stay unchanged.")
        return

    if args.sync_registry:
        save_registry(created)
        written = write_github_numbers(specs, created)
        print(f"Registry synchronized: {len(created)} identities; github numbers written to {len(written)} files. No issues created.")
        return

    needed_milestones = {specs[code][0].get("milestone") for code in selected}
    for index, milestone in enumerate(milestones, 1):
        title = milestone["title"]
        if title not in needed_milestones:
            continue
        current = live_milestones.get(title)
        if current:
            if args.sync_milestones and current["description"] != milestone["description"]:
                sh("gh", "api", "-X", "PATCH", f"repos/{repo}/milestones/{current['number']}",
                   "-f", f"description={milestone['description']}")
            continue
        command = ["gh", "api", "-X", "POST", f"repos/{repo}/milestones",
                   "-f", f"title={title}", "-f", f"description={milestone['description']}"]
        if start:
            due = (start + timedelta(days=14 * index)).isoformat() + "T23:59:59Z"
            command += ["-f", f"due_on={due}"]
        sh(*command)

    save_registry(created)
    ordered = sorted(selected, key=lambda code: (not code.startswith("E"), code))
    for code in ordered:
        meta, body, _ = specs[code]
        parent = created.get(meta.get("epic"))
        if code not in created:
            created[code] = create_issue(repo, meta, body, parent, assignees, specs, created)
            save_registry(created)
            write_github_numbers({code: specs[code]}, created)
            print(f"Created {code}: #{created[code]} (github: {created[code]} written to {specs[code][2].name})")
        if parent:
            link_sub_issue(repo, parent, created[code])
    print("Publication complete. Existing descriptions were not rewritten; Project placement is a separate explicit step.")


if __name__ == "__main__":
    main()
