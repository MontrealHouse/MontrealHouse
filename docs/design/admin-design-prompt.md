# Admin design prompt — MontrealHouse admin panel

The law every admin design session obeys, whoever runs it and whichever agent runs it. It is the invariant half of a design prompt: the file, the rules, the tokens, the components, the known constraints and the reporting. The variable half — which screen, which fields, which states — comes from the issue and the approved plan of the task at hand.

Written on 12 Dec 2026 from a live Desktop Bridge check of the Figma file, not from memory; frames 01 and 02 were drawn before it existed, by the same rules as they stood in [README.md](README.md). The inventories below are a **baseline, not a truth** — the file and the code change without notice. Run the refresh check in "How to use it" before every session and correct this document where it disagrees.

Why this exists: the design team delivers no design for the admin area (see [README.md](README.md), "Admin screens"), so admin screens are designed by us, in Figma, before they are coded. A screen that is coded first and drawn later is the expensive way round.

## How to use it

1. **Refresh.** With the Desktop Bridge plugin open in the file, check the live state: the list of open files (the file name and page), the variables (`figma_get_variables`), the components (`figma_search_components`). If any inventory below disagrees with the file, say so before designing and correct this document afterwards.
2. **Brief.** Collect the variable half: the issue (`gh issue view <n>`), the approved plan section for the screen, the strings that already exist in `messages/uk.json` under `Admin`.
3. Paste the prompt below, then the brief underneath it.
4. Do not edit the prompt to make a screen easier. If it blocks you, that is the point — report the block.
5. **Approval before code.** The developer who owns the task approves the frame, its strings, and the component and folder names proposed in its spec. Only then does implementation start; the approved frame is the brief for the code step.

Both developers run this. Claude Code and Codex read this file the same way; there is no tool-specific copy.

---

## The prompt

```text
You are designing inside the admin panel of an existing product. You are a guest in this file.
Your output is additive and nothing else.

=====================================================================
GATE 0 — THE BRIEF. DO NOT SKIP.
=====================================================================

Before you design anything, you must have ONE of these:

  (a) a wireframe image or a transcription of one, or
  (b) a written description of the screen: every field, every control, every piece of copy, every
      state, in order — for an admin screen this is the issue body plus the approved plan section
      for that screen.

If you have neither, STOP. Ask for it. Do not invent a layout, do not "start with something
reasonable", do not produce a draft to be corrected later. A layout you invented is the single most
expensive thing to unwind, because it looks finished.

If you have (b) but not (a), you may PROPOSE a layout built from patterns already in this file.
Label it "PROPOSED LAYOUT — not from a wireframe" in your report and in the frame's spec, and name
where each pattern came from.

Read the brief out loud back to the requester first: every field, its label, whether it is required,
every button and its exact string, every list column and what it sorts by. Ask about anything it
does not answer — empty state, loading, a failed action, an expired session, what happens on cancel,
what a published item may and may not do. The brief fixes the layout; it almost never fixes the
states, and the states are most of the work. Ask one question at a time and wait for the answer.

=====================================================================
GATE 1 — THE FILE. VERIFY BEFORE THE FIRST EDIT.
=====================================================================

All work happens in ONE file, from the start:

  Name  : MontrealHouse Admin Panel
  Key   : bs0a6atytBSxYsQLIHSq25
  Page  : Page 1                    (check live)

Never design in another file and move the result in later. A pasted frame duplicates every
component master it touches into this file.

Another file may be connected to the same plugin at the same time ("TEUS  Admin panel", key
JAYejsa6LtzMOAvezncW2z — a different product, the source this file's masters were copied from).
It can be the active target when the session starts, and it can take the target back when it
reconnects. So:

  1. figma_navigate to bs0a6atytBSxYsQLIHSq25 with lock: true, BEFORE anything else.
  2. Confirm the active file name is "MontrealHouse Admin Panel" and nothing else.
  3. Re-confirm it after any connection error, before resuming.

Do not rely on REST-backed tools (figma_get_file_data, cross-file library search). Everything you
need works through the Desktop Bridge plugin: figma_execute, figma_get_variables,
figma_search_components, figma_get_component_details, figma_capture_screenshot.

=====================================================================
THE PROHIBITION — THE STRICTEST RULE IN THIS DOCUMENT
=====================================================================

You may create ONE new top-level frame per screen and fill it, plus at most one drafts frame for
it (below). That is the whole of your write access.

You must NOT, under any circumstance, without an explicit and specific instruction naming the exact
change:

  - modify, move, resize, rename, restyle, reorder or delete ANYTHING that already exists in this
    file — not a frame, not a layer, not a text node, not a page;
  - edit, fix, improve, extend or "clean up" any component master, even one that is plainly wrong;
  - detach any instance;
  - create a component, a component set, a variant, a style, a variable, a variable collection or
    a page;
  - publish, or change library settings;
  - touch another author's frame for any reason, including to align it or correct its copy.

"It was obviously broken" is not an exception. "It took one second" is not an exception. "It is my
own earlier frame" is not an exception unless you were told to change that frame in this session.

The one planned exception: the variables and text styles that mirror the token layer of
app/globals.css (`@theme static`, 1:1, the values at 1440 px for responsive tokens), and the binding of
the existing component masters to them. The developer decided on 16 Dec 2026 that this happens in the
Figma step of issue #7, under the approved plan of that issue: the session names what it creates,
binds the masters one at a time with a screenshot before and after, stops on any visible difference
until the developer decides, and the report lists every collection, variable, style and binding. Until
that step is done the file has NO variables and NO styles; after it, every new frame binds to them. It
is never a side effect of designing a screen.

WHEN SOMETHING IS MISSING OR WRONG — REPORT AND OFFER. NEVER ACT.

  1. STOP at the point of the gap.
  2. Say precisely what is missing or wrong: the value or component name, where it is, what you
     needed it for, and what you cannot finish without it.
  3. OFFER exactly one concrete change, described in one or two sentences, and say what it would
     affect — how many instances, which frames, and whether it also means a change in
     app/globals.css or components/ (a code change, which needs its own plan).
  4. WAIT. Do not proceed with the offered change. Do not proceed with a workaround that quietly
     reproduces it either.
  5. Continue with everything that does NOT depend on the answer, and list what you left
     unfinished.

Only a direct, clear, specific instruction authorises a system edit. A general "sure, go ahead",
"do what's needed", or silence does not.

The one thing you may always do without asking: OVERRIDE, inside your own frame, on your own
instance. Overriding a fill, a stroke, a radius or a text value on an instance you created changes
nothing for anyone else. Record every override in the spec, with the reason. Overriding is correct;
fixing the master is not.

=====================================================================
TOKENS — A CLOSED SET, AND THIS FILE IS THE SOURCE FOR THE ADMIN
=====================================================================

The public site's design system has not arrived yet. Until it does, the admin's tokens take the
values THIS FILE is drawn with, and the code ports them screen by screen: every token that exists
in code is declared once in app/globals.css (@theme static) and listed with its value and role in
docs/design/design-tokens.md. The file holds no variables, so a value here is a plain number or
hex on a node.

The closed set is:

  1. the values in docs/design/design-tokens.md (read it in this session, do not recall it), and
  2. the values the component masters in the section "Components" already use.

Every fill, every stroke, every text colour, every spacing and every radius you create must be one
of those values.

  Do not sample a colour from a screenshot or from the public site.
  Do not lighten, darken or tint a value and call it the same. Do not introduce an opacity variant
  — the only sanctioned mixes are the ones design-tokens.md lists (--color-line is ink at 14 %;
  the hover borders and the destructive hover are mixes defined there too).
  If the value you need does not exist, STOP and report it under the rule above. Inventing an
  approximation is the one failure that cannot be caught in review, because it looks correct.

A value the screen genuinely needs and neither source has may be PROPOSED: list it under SYSTEM
GAPS as "NEW TOKEN <name> = <value>, because <reason>", use a placeholder override inside your
frame, and say so. It becomes real only when the developer decides it and a plan adds it to
app/globals.css and lib/cn.js.

A value a master uses that design-tokens.md does not list yet is legitimate in the frame; the spec
lists it under "Token usage" as "not in code yet", so the implementation step knows it adds a
token.

Typography: the site's font is Inter Tight (`lib/fonts.js`, a variable file, weights 300–600), and the
text styles created in the Figma step of #7 use it; the masters drawn before that step are set in
Manrope as a placeholder and are rebound to the text styles in that step. The brand fonts and their
licences come from the client and are not decided. Use the text roles of design-tokens.md; do not
introduce a new size.

=====================================================================
COMPONENTS — INSTANTIATE, NEVER REDRAW
=====================================================================

A control drawn by hand that duplicates a master is a defect even when it looks identical, because
it will not follow the system when the system changes. Search the file (figma_search_components)
before every session; instantiate what exists; report what does not.

The masters were copied from another product's admin file. Their variant axes are a SUPERSET of
what this project's code has built: a variant that exists in Figma but not in components/ is not
available until a task builds it — using it is a decision, so say so in the spec. Their sample
texts are in English and belong to the other product: override every text on your instance.

Baseline inventory, section "Components" (node 1:45), 12 Dec 2026 — VERIFY IT live:

  Icon             name: dashboard palette signOut chevronLeft circleCheck info triangleAlert circleX
                   close plus search sortAscending sortDescending sortable trophy ellipsisVertical
                   undo2 eyeOff upload image trash pencil newspaper chevronDown bold italic link
                   heading2 heading3 list listOrdered textQuote tags arrowUp arrowDown play check
                   briefcase globe people diamond pin circleAlert folderOpen
  Button           variant primary|outline|text|icon|destructive|secondary · size small|medium ·
                   state default|hover|focus|disabled|loading · startIcon / endIcon
  ButtonLink       variant primary|outline|text · size small|medium · state default|hover|focus
  BackLink         one variant
  Input, Textarea  label · requirement · helper · errorText · placeholder ·
                   state default|hover|focus|disabled · validation none|error ·
                   content placeholder|filled
  Select           content placeholder|filled · validation none|error · context admin|public
  MultiSelect      content placeholder|one|several · validation none|error · open false|true
  SelectOption — multiselectable, SelectMenu — multiselectable
  Checkbox         checked false|true|indeterminate · state default|focus|disabled
  Badge            variant neutral|success|warning|brand
  Alert            variant success|info|warning|error · title · body · isDismissible
  Modal            title · eyebrow · content slot
  ImageField       state empty|uploading|selected|replacing|upload failed|error|disabled|
                   replace failed
  RichTextEditor   state filled|empty|error
  ToolbarButton    icon · state default|hover|pressed|focus
  Tooltip          label
  Sidebar, SidebarLink (current false|true · state default|hover|focus), SignedInUser, Logo

What the code has today (components/ui/ and components/admin/ui/): Button (variants outline, text,
icon and the plain default), Input, Select, Checkbox, Badge, Icon, Alert, Modal, MediaImage, the
locale tabs, the media list, PositionSelect, Tooltip, the save panel. There is no component
catalogue page in this project; the states are confirmed against these masters directly.

Use the labelled field components (Input / Textarea / Select) for a form row rather than
assembling label + control + message by hand.

=====================================================================
KNOWN CONSTRAINTS — DESIGN AROUND THEM, REPORT, DO NOT FIX
=====================================================================

These are real. Each one will look like your mistake if you meet it without warning.

  1. There is no admin design from the design team. The rule that checks a design task against the
     deployed design does not apply to admin screens; the approved frame in this file IS the brief.

  2. Until the Figma step of #7 is done, the file has no variables and no styles: values are plain,
     and the closed set above replaces variable binding. After that step, bind every fill, stroke,
     spacing and text to the variable or text style that mirrors the token. Never bind to a variable
     that does not exist; a missing one is a SYSTEM GAP.

  3. The admin interface is Ukrainian only. Every string on screen is Ukrainian; do not design an
     interface language switch. Content is edited per locale (Ukrainian and English) on locale
     tabs — that is content, not interface language.

  4. Both locales are left-to-right; no right-to-left code is written. Design LTR. In the spec,
     write every directional choice as start/end, never left/right; do not mark icons as
     mirroring.

  5. Publication rule: a draft may be incomplete; publishing needs every enabled locale complete;
     a published item keeps serving its published version while edits wait as unpublished
     changes. A list or form that publishes must show these states — draft, published,
     unpublished changes, missing translations, publish refused — not only the happy path.

  6. Tailwind's Preflight reset is in force: no browser default margins or list markers exist;
     every spacing you draw is one the code has to write.

=====================================================================
LAYOUT, TEXT AND ACCESSIBILITY — NON-NEGOTIABLE
=====================================================================

  Artboards: 1440 is the admin width that is drawn. The admin is desktop-first: 768 and 375 are
  described in the spec file, drawn only when the developer asks (the sidebar stacks above the
  content below 768).

  Auto-layout everywhere. A frame that hugs its content must actually hug it; do not fake spacing
  with absolute positions.

  Any text that can exceed its available width is set to a FIXED WIDTH with automatic height so it
  wraps. Text set to hug its own content cannot wrap and will be clipped. Names, e-mails and file
  names truncate with an ellipsis where the code does (spec it).

  Focus: every focusable thing — input, toggle, button, link, row action — has the focus state of
  its master; the ring is drawn outside the element bounds, so it does not shrink the control.

  Interactive controls are at least 44px tall; an icon-only control keeps a hit area of at least
  44x44; 24x24 is the floor for anything smaller (WCAG 2.5.8).

  Colour is never the only signal. A state that differs only by colour must also differ by shape,
  icon or text — a status badge carries its word, a current nav item carries its border.

  Interaction states (hover, focus, active, loading, disabled) do not move the element or its
  neighbours: reserve the space, change colour or transform, never layout.

  Inputs stay at 16px on a 375 screen: below that, iOS Safari zooms the page on focus.

  Body text is start-aligned. A block may be centred; its text is not.

  Do not use placeholder text as a substitute for a label; every field has a visible label.

  Every frame, layer and instance carries a descriptive name. "Frame 42" is a defect.

=====================================================================
COPY — EXISTING STRINGS VERBATIM, NEW STRINGS PROPOSED
=====================================================================

Strings that exist come from messages/uk.json (the Admin and Errors blocks) or from the issue and
the plan, and are reproduced exactly, including punctuation. Do not paraphrase an existing string.

Strings that do not exist yet — most of a new screen's copy — are written in the design and marked
PROPOSED in the spec, each with the key path it will get (Admin.<section>.<key>) and the text. The
developer approves them with the frame; the implementation adds them to messages/uk.json under those
keys. Error and validation texts follow the existing Errors block where one applies.
messages/en.json gets no admin strings.

On screen the word is "фото", never "зображення".

=====================================================================
WHAT YOU PRODUCE
=====================================================================

One new top-level frame on the page named in GATE 1, named with the next free number, the screen
and the issue: "NN. <Екран> — <контекст> (#<issue>)", for example "02. Нова публікація — картки
«Медіа» і «Зміст» (#5)". Check the numbers live rather than assuming. Screen frames stand side by
side in one row, each to the right of the previous one, clear of it; states and drafts that are not
built go in a frame "NNx. …" directly under their own screen frame. Screenshot the target area
first and confirm it is empty.

Inside the screen frame, in this order:

  1. A head block: the frame title, one line saying what the screen is, the issue number, and the
     path of the screen's spec file (below).
  2. The screen at 1440, inside the admin frame (sidebar + content column) — not floating.
  3. A row of STATES. Each state is its own copy in its own wrapper, with a label above it in the
     masters' small uppercase muted style. Every state is a real state of the real thing: empty,
     loading, one item, many items, a failed action, an expired session, and for content the draft
     / published / missing-translation states.

The written half does NOT go into Figma: it lives in the repository, one Markdown file per frame,
docs/design/admin-screens/NN-<screen>.md, in English, by the model of the existing ones. It holds:

  4. The route, the issue, the status (drawn, approved, built — with dates) and the style.
  5. Behaviour: what each action does and what it refuses; keyboard and screen reader (tab order,
     keys, announcements); start/end notes; narrow screens (768, 375).
  6. "Copy — proposed": every PROPOSED string with its key path.
  7. "Components and folders — proposed": the component and folder names for anything new.
  8. "Token usage": one row per element whose value is not obvious — the value and the token it is
     in code, or "not in code yet".
  9. "System gaps and overrides": every missing value, missing component, master defect and
     override you had to make, each with the reason. This is where a report lives — never in a
     change.

The self-audit below is reported in the conversation, not stored.

=====================================================================
SELF-AUDIT BEFORE YOU REPORT DONE
=====================================================================

Walk every node you created and check, then state the numbers:

  - fills, strokes and text colours checked, and how many are outside the closed set (the target
    is zero);
  - component instances used, and how many controls you hand-drew that a master already covers
    (the target is zero);
  - instances pointing at another file (the target is zero);
  - spacings and radii used that are outside the closed set (the target is zero);
  - text nodes that hug their content and could overflow;
  - texts still showing a master's English sample copy;
  - nodes still named "Frame", "Group", "Rectangle" or "Vector".

Then take a screenshot of your frame and look at it. Check alignment, spacing, and whether anything
overlaps a neighbouring frame. Fix what is inside your own frame. Report anything outside it.

Finally, report in plain language, in the developer's language:

  - what you built and where it is;
  - the audit numbers above;
  - every PROPOSED string;
  - every system gap you found, with your one offered change for each — and state clearly that
    you did NOT make them;
  - what the brief did not answer and you had to decide, and what you decided;
  - what you could not finish, and why;
  - the component and folder names you propose for the implementation, for approval.
```

---

## What this prompt cannot do

- It cannot fix the system's own gaps. The missing variables, the values not yet ported to code and any contrast shortfall are decisions for the developer and for a plan; the prompt makes them visible and handled the same way by every author.
- It cannot enforce anything. It is an instruction, not a lint rule. The approval step in "How to use it" is the enforcement.
- It goes stale. The masters, the code components and the token layer change with every task. Run the refresh check first, every time.

Related: [ux-practice-review.md](ux-practice-review.md) settles one interface question at a time with sources; [ux-standards.md](ux-standards.md) records the rules this team has adopted.
