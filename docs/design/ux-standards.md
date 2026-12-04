# UX standards — the interface rules this team has adopted

The log that [ux-practice-review.md](ux-practice-review.md) reads first and that every admin design session applies. One entry per rule. An entry is added when a question was settled with a source, or when a project decision fixes an interface behaviour; it is never edited silently — a changed mind is a new status with a date.

Statuses:

- **ADOPTED** — settled; apply it, do not re-argue it.
- **CONTESTED** — a side was chosen and the losing case is recorded; reopen only with a source the entry does not already answer.
- **OPEN** — asked, not yet decided; says who decides.
- **CARRIED OVER** — adopted in the team's previous project, with its sources; applies here by default until the developer confirms or changes it for this product. A confirmed entry becomes ADOPTED with the new date.

Entry template:

```markdown
### <short rule as a sentence>

- Status: ADOPTED | CONTESTED | OPEN | CARRIED OVER — <date>
- Applies to: <which screens or components>
- Source: <VERIFIED url + quoted line | project decision + where it is recorded>
- Against it: <the strongest counter-argument, one or two lines>
- Decided by: <developer | product owner | team>
```

The sources below were VERIFIED on the date of the entry in the previous project. The mark applies only to a page opened in the current run: fetch the page again before quoting it as VERIFIED here.

---

## Entries

### A link opens in the same tab; a new tab only keeps typed input or shows the site beside the editing

- Status: CARRIED OVER — 2026-10-18
- Applies to: every link. Same tab: links to our own pages, inside an article body too; the admin list buttons "New …", the row title and Edit. New tab, always with "(opens in a new tab)" in the link: a link that would lose input typed into a form ("New category" from inside an edit form, "Sign in again", "Open the current version" in a conflict alert); a "View on site" from the admin; external links of the public site, when the design does so.
- Source: NN/g, <https://www.nngroup.com/articles/new-browser-windows-and-tabs/>, "Summing It Up": "For the most part, always open links in the same browser tab or window"; its example of a content manager who edits in one tab and views a preview in another. GOV.UK Design System, <https://design-system.service.gov.uk/styles/links/>, "Opening links in a new tab": "Avoid opening links in a new tab or window. It can be disorienting", with the use case "to stop the user losing information they've entered into a form". WCAG 2.2 technique G200, <https://www.w3.org/WAI/WCAG22/Techniques/general/G200>: "it is better not to open new windows and tabs", especially "while completing a form"; G201, <https://www.w3.org/WAI/WCAG22/Techniques/general/G201>: in a new tab "their browser's "back" button will not work", hence the warning in the link.
- Against it: an editor keeps their place in a long list or article — Back and Ctrl+click (middle click) already give that, because every link is a real `<a href>`. NN/g does not support "external links always in a new tab" on the link type alone.
- Decided by: developer.

### A modal traps focus, closes on Escape, and returns focus to the element that opened it

- Status: CARRIED OVER — 2026-09-22
- Applies to: every dialog, public site and admin.
- Source: project rule, `docs/rules/code-conventions.md`, "Accessibility" ("Modal: focus trap, `Escape` closes, focus returns to the trigger"). WAI-ARIA APG, Dialog (Modal) pattern, <https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/>.
- Against it: none recorded.
- Decided by: team.

### Every input has a visible label; placeholder text is never the label

- Status: CARRIED OVER — 2026-09-22
- Applies to: every form, public and admin.
- Source: project rule, `docs/rules/code-conventions.md`, "Accessibility" ("Every input has a label (visible or `sr-only`)"); quality criterion A2.
- Against it: none recorded.
- Decided by: team.

### Interaction states never move the element or its neighbours

- Status: CARRIED OVER — 2026-09-22
- Applies to: hover, focus, active, loading and disabled states of every control; the current item of a navigation (reserve the border, change its colour).
- Source: project rule, quality criterion B12 in `docs/rules/quality-criteria.md`.
- Against it: none recorded.
- Decided by: team.

### A published item is unpublished before it can be deleted

- Status: CARRIED OVER — 2026-09-28
- Applies to: every content entity in the admin.
- Source: project decision of the previous project: the delete action returns a conflict for a published item; the publication rule "unpublish first to remove content".
- Against it: one-step "delete anyway" is faster for an editor; rejected because the admin has no undo and a delete removes content from the live site at once.
- Decided by: developer, within the product owner's publication rule.

### While any action of an edit form is pending, all its buttons and fields are disabled

- Status: CARRIED OVER — 2026-09-28
- Applies to: admin edit forms (save, publish, unpublish on one form).
- Source: project decision of the previous project: with one action in flight at a time "the last completed result" is unambiguous, and input typed during the wait is neither lost nor counted as saved.
- Against it: a disabled form feels slower than an optimistic one; rejected because React may deliver several concurrent action results in one render and a stale error could replace a newer success.
- Decided by: developer.

### An order change in an admin list is an explicit action that goes live at once

- Status: CARRIED OVER — 2026-11-04
- Applies to: the Position column of every ordered admin list.
- Source: project decision of the previous project — choosing a number does not move anything, the confirm button does; the move changes the site without Save. WCAG 2.2, 3.2.2 On Input: changing a control does not change the context unless the user was told before — with a native select the arrow keys fire `change` on every step.
- Against it: moving on change saves a click; rejected because the site changes at once and a keyboard user would publish every intermediate position. A batch "Save order" for the whole list was also rejected: the table would become client state, which conflicts with sorting by another column and with pages.
- Decided by: developer.

### A row's confirm button is always shown, disabled until the row changes

- Status: CARRIED OVER — 2026-11-05
- Applies to: the confirm (✓) button of the position control in admin lists.
- Source: project decision of the previous project, after a browser check: the button stays in place and is `disabled` while the chosen number equals the current one, like Save without changes; when ready it takes the publish colours, on hover and focus a border with a glow. A choice made against an order that has since changed is dropped.
- Against it: showing the button only after a change keeps the column calmer; rejected because the two states must differ at a glance and the control must not jump when the button appears.
- Decided by: developer.

### A number that names a place in a list is called "Position"

- Status: CARRIED OVER — 2026-11-05
- Applies to: column headers, labels, buttons and announcements of the admin lists.
- Source: project decision of the previous project: the column header, the select's label, the confirm button and the announcement all say "Position"; "order" stays the word for the sequence in descriptions, and the name of the database column and the sort key.
- Against it: "Order" was the earlier header; rejected because one thing had two names in the same screen.
- Decided by: developer.

### An empty collection hides its section and every link to it; the admin warns before the last item goes

- Status: CARRIED OVER — 2026-11-04
- Applies to: every public section fed by a collection the admin can empty, and the navigation links to it.
- Source: project decision of the previous project (WCAG 2.2, 3.2.3 Consistent Navigation; Nielsen Norman Group on confirmation dialogs for serious, non-routine actions). A link to a missing anchor leaves the visitor mid-page, because the client router does not scroll when the hash target is missing. The Unpublish confirmation of the last published item says what disappears; it warns, it does not block.
- Against it: keeping the section with an empty-state text tells the visitor the feature exists; rejected because the public site has no use for an empty block.
- Decided by: developer.

### Admin list filters are a row of labelled selects under the search field, at most five per row

- Status: CARRIED OVER — 2026-11-20
- Applies to: the filter bar of every admin list; single-choice filters only. The shared `Select` with a visible label, in one row under the search field, wrapping onto more rows on a narrow screen. The search inside a select opens only in filters whose values come from the data (year, category, country); filters with a fixed set of values (status, translations, type) have none. A "Filters" button that hides the row on phones is a possible later improvement.
- Source: WAI-ARIA APG, Select-Only Combobox, <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/>, "Accessibility Features": "Navigating the list of options does not set the value of the input." Carbon, Filtering, <https://carbondesignsystem.com/patterns/filtering/>, "Single selection": the types of single-selection filters include "Basic dropdown". Carbon, Data table, <https://carbondesignsystem.com/components/data-table/usage/>, "Table toolbar": "Include up to five actions within the table toolbar." Primer, SegmentedControl guidelines, <https://primer.style/product/components/segmented-control/guidelines/>, "Segments": "Don't use a SegmentedControl for more than 5 options." The limit of five per row is a judgement by analogy and by measurement, not a documented number.
- Against it: GOV.UK Design System, Select, <https://design-system.service.gov.uk/components/select/>, "When to use this component": "The select component should only be used as a last resort in public-facing services because research shows that some users find selects very difficult to use." NN/g, <https://www.nngroup.com/articles/listbox-dropdown/>: "For small sets of options, use radio buttons." Rejected: the admin's users are trained editors, not the public; chips do not fit five filters in one row; two control models in one bar would confuse.
- Decided by: developer.

### Admin list filters apply with a submit button, and focus moves to the result count

- Status: CARRIED OVER — 2026-11-20
- Applies to: the filter bar of every admin list, in one GET form with the search field and the hidden sort fields. "Apply filters" at the end of the filter row and "Search" in the search field both submit the whole form (search, every filter, sort), are always enabled, and return to page 1. Choosing a value submits nothing. After "Apply filters", "Search", a chip's remove link or "Clear filters", focus moves to the result count (as after deleting a row); Back, page links and sort links leave focus to the browser. The form is keyed by the query of the URL so that every navigation shows the values in the URL; the key sits on a wrapper, not on `<Form>`.
- Source: WCAG 2.2, Understanding 3.2.2 On Input, <https://www.w3.org/WAI/WCAG22/Understanding/on-input.html>, "Buttons that submit data": "A button that submits a form and navigates the user to a new page is activating a control, not changing a setting." Same page, Key Terms, "changes of context": "Changes in content, such as an expanding outline, dynamic menu, or a tab control do not necessarily change the context, unless they also change one of the above (e.g., focus)." The form is rebuilt from the URL after a navigation, so applying a filter on select would drop focus — a change of context caused by changing a setting. NN/g, Applying Filters, <https://www.nngroup.com/articles/applying-filters/>, "User Intent": "This essentially means to err on the side of batch filtering and include an Apply button in your filter design." Carbon, Filtering, <https://carbondesignsystem.com/patterns/filtering/>, "Multiple filters with batch updates". Next.js 16 leaves focus untouched on a client navigation (the installed source, `client/components/layout-router.js`), so the product moves focus itself.
- Against it: one more click, and a chosen value can disagree with the list until "Apply filters" is pressed; NN/g's own article treats batch filtering as weaker for exploratory browsing. Applying on select with focus restored to the same select was rejected: a request per filter, and unsent search text would be applied silently. Disabling "Apply filters" until something changes was rejected: applying only reads data, both buttons of the form behave alike, and a disabled button is skipped by Tab.
- Decided by: developer.

### Applied filters show as removable chips in a "Filtered by" row, with Clear filters at the end

- Status: CARRIED OVER — 2026-11-20
- Applies to: every admin list with a filter bar. The row sits between the filter bar and the result count and appears only while a filter is applied. One chip per applied filter, "{label}: {value}", is a link to the same URL without that filter, on page 1, named "Remove filter {label}: {value}". "Clear filters" at the end of the row removes every filter and the search and keeps the sort. A value chosen but not applied has no chip. The result count reads the number only ("12 posts").
- Source: MOJ Design System, Filter, <https://design-patterns.service.justice.gov.uk/components/filter/>, "How to use": "The selected filters are displayed at the top to let users see what they've selected and remove them easily. Clicking on a selected filter refreshes the page and removes the filter." NN/g, Data Tables, <https://www.nngroup.com/articles/data-tables/>, "Find Record(s) that Fit Specific Criteria": "there should be a clear visual indication that filters are active". Carbon, Filtering, <https://carbondesignsystem.com/patterns/filtering/>, "Filter states": "At a minimum, the indicator should include the number of filters applied and have the option to clear filters without re-opening the filter container."
- Against it: the selects already show the applied values, so the chips repeat them; kept because a chip removes one filter in one click, while a select needs open, choose All, apply. A toggle-button chip component is not reused for this: a removable chip is a link.
- Decided by: developer.

### A filtered column carries no mark; the filter label names the date it reads

- Status: CARRIED OVER — 2026-11-20
- Applies to: the column headers of every admin list with a filter bar. A header shows only its label and the sort icon. Where a year can come from several dates, the filter label names it ("Year posted", "Year published"); the chip repeats the label.
- Source: MOJ Design System, Filter, <https://design-patterns.service.justice.gov.uk/components/filter/>, "Research": "Some users try to filter from the columns headings."; "Things we don't know enough about": "How to alleviate confusion between filter and sorting columns." A filter icon in a header that sorts on click invites a click to filter. The UX practice review of 20 Nov 2026 found no design system (Carbon, Primer, Atlassian, MOJ, WAI-ARIA APG) that documents a mark on a filtered column header, and the "Filtered by" row already gives the indication NN/g asks for (entry above).
- Against it: the table no longer shows which column a filter reads; the filter and chip labels say it in words. The researched alternative — a funnel icon at the end of the header, `aria-hidden`, a hidden "filtered" and a reserved slot — was rejected by the developer.
- Decided by: developer.

### Admin table pagination shows seven fixed slots between Previous and Next; the current page is a link

- Status: CARRIED OVER — 2026-11-20
- Applies to: the pagination under every admin list; shown only with more than one page; 20 rows per page, no page-size choice. Up to 7 pages — every number; current page ≤ 4 — `1 2 3 4 5 … N`; current page ≥ N−3 — `1 … N−4 N−3 N−2 N−1 N`; otherwise `1 … c−1 c c+1 … N`. Each number is a link named "Page N", 32 × 32 px; the current page is a link with `aria-current="page"` in the primary look, the others outline; "…" is `aria-hidden` and not a link. Previous and Next are chevron icon buttons named "Previous page" and "Next page", disabled on the first and the last page. `nav` named "Pagination" around an `ul`. From page 2 the tab title reads "{title} — Page N". No "Page X of Y", no "Go to page".
- Source: USWDS, Pagination, <https://designsystem.digital.gov/components/pagination/>: "The component features a maximum of seven slots."; "Display the same number of slots for each page in the set."; "Bounded sets can show overflow indicators in Slot 2 and Slot 6 only."; "Use aria-current="page" on the current page's link item to properly voice the current page for screen readers."; "Use an unordered list for the navigation items." GOV.UK Design System, Pagination, <https://design-system.service.gov.uk/components/pagination/>: "Show the page number in the page <title> so that screen reader users know they've navigated to a different page." WAI-ARIA APG, Keyboard Interface, <https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/>, "Focusability of disabled controls": a disabled element whose presence can be inferred from nearby focusable elements is removed from the focus order with the HTML `disabled` attribute, with the example of the "Previous" button on the first page. WCAG 2.2, Understanding 2.5.8 Target Size (Minimum), <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>: at least 24 by 24 CSS pixels — 32 px leaves a margin. Next.js 16's route announcer reads only a change of `document.title` (the installed source, `client/components/app-router-announcer.js`), hence the page number in the title.
- Against it: GOV.UK, "First and last pages": "Do not show the previous page link on the first page – and do not show the next page link on the last page."; USWDS also hides them. Kept disabled so the row does not shift. GOV.UK shows a variable count of numbers; fixed slots keep the width of the row. 44 px targets were rejected as too large for the admin, 24 px as exactly the minimum with no margin. Hiding "…" from screen readers is a judgement: GOV.UK leaves it readable and USWDS labels it.
- Decided by: developer.
