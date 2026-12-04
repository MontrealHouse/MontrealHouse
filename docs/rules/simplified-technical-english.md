# Simplified Technical English — how to write instructions that cannot be misread

How every explanation to the developer and every instruction for the client is written: in chat, in a plan, in a guide, in a report. The rule itself is in [work-format.md](work-format.md), section 5 "Communication"; this file is the method.

## What it is

**Simplified Technical English (STE)** is the **ASD-STE100** standard for technical documentation. The aviation industry created it for aircraft maintenance manuals. A mechanic whose first language is not English reads the manual in a hangar, in a hurry. A misunderstanding can cost an accident. So the language of the manuals was made as simple and unambiguous as possible.

Today STE is used beyond aviation: in defence equipment, mechanical engineering, medical devices and software documentation. The standard is written for English, but its principles carry over to any language, including Ukrainian.

The standard has two parts:

1. **Writing rules** — how to build sentences, paragraphs and steps.
2. **A dictionary** — a limited list of approved words, each with one meaning.

## The main rules

### Words

- **One word, one meaning.** If the action is called "save", do not call the same action "write" or "store" later.
- **One thing, one name.** The **Publish** button is **Publish** everywhere, never "the publication button", "publishing" or "putting it live".
- **Interface names exactly as on screen.** Including the language and the capital letters.
- **Concrete verbs.** "Click", "select", "enter", not "perform", "carry out", "conduct".

### Sentences

- **An instruction has up to 20 words in a sentence, a description up to 25.**
- **One action, one sentence.** Two actions together only when they really happen at the same time.
- **The imperative in instructions.** "Click **Save**", not "**Save** should be clicked" or "**Save** is clicked".
- **The active voice.** "The admin creates a draft", not "A draft is created".
- **The condition first, then the action.** "If the button is grey, fill in every language."

### Paragraphs and steps

- **A paragraph is one topic, up to 6 sentences.**
- **Steps are a numbered list**, one step per item.
- **After a step, the expected result**, when it matters to check it: "The status becomes **Draft**."
- **A warning before the step**, never after it. A person follows the instruction in order and may not read on.

### Warnings

STE has two levels:

- **WARNING** — a risk to people. Rarely needed here.
- **CAUTION** — a risk to equipment or data. Here: "the deletion is final", "visitors see it at once".

A warning is short: what happens and how to avoid it.

## Examples: before → after

**Before:** "After you have filled in all the required fields in all languages, it will be possible to perform the publication of the record by clicking the corresponding button in the panel on the right."

**After:**

1. Fill in every **Required to publish** field on the **EN**, **UA** and **RU** tabs.
2. Click **Publish**.

Result: the status is **Published**.

---

**Before:** "It should be remembered that the deletion of a record cannot be undone, so before deleting, make sure it will not be needed again."

**After:**

> **Caution.** The deletion is final. The record cannot be restored.

1. Open the list.
2. In the record's row, open the actions menu → **Delete**.
3. Click **Delete** in the confirmation dialog.

---

**Before:** "Changes made to a published record and saved will not be reflected on the website until they have been published."

**After:** "After **Save** the website shows the old version. To show the changes, click **Publish changes**."

## Related approaches

| Approach | What it is | How it differs from STE |
| --- | --- | --- |
| **Plain language** | the principle "write so that the reader understands the first time"; the US has official Federal Plain Language Guidelines | broader and softer: no dictionary and no hard limits |
| **Information Mapping** | a method of splitting text into blocks by type: procedure, principle, fact, comparison | about the structure of a document, not about sentences |
| **DITA task topic** | an instruction template: goal → prerequisites → steps → result | an XML standard for technical documentation; STE is often used inside it |
| **Checklist (aviation)** | a short list "item — expected state" | for checking, not for learning: the reader already knows how |

## Instruction template

```markdown
## <What we do — a verb: "Publish a post">

Before you start: <what has to be ready>.

> **Caution.** <the risk, if any>.

1. <Action>.
2. <Action>.
   Result: <what the person sees>.
3. <Action>.

If <problem> — <what to do>.
```

## Check before sending

- [ ] Is every step one action?
- [ ] Are the sentences in the steps up to 20 words?
- [ ] Are button and field names exactly as on screen?
- [ ] Is one thing called the same everywhere?
- [ ] Does every warning stand before the step it concerns?
- [ ] After the important steps, is it said what the person sees?
- [ ] No "should", "it is necessary to perform", no passive voice?

## Sources

- ASD-STE100, the standard's official site: <https://www.asd-ste100.org> — the standard itself is issued free on request.
- Federal Plain Language Guidelines: <https://www.plainlanguage.gov/guidelines/>.
- Information Mapping: <https://informationmapping.com>.
- OASIS DITA, Task topic: <https://docs.oasis-open.org/dita/dita/v1.3/os/part3-all-inclusive/langRef/technicalContent/task.html>.
