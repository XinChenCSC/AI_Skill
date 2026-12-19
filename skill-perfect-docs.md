---
name: perfect-docs
description: "The target state for a library's documentation site: quick starts, Learn, Guides and Reference, one home per fact, concepts taught in learning-graph order, every code example checked against the source, every export covered, rigorous cross-links, redirects for every moved URL. Use when writing, restructuring or auditing a docs site, deciding where a piece of documentation belongs, or adding a check that keeps docs true to the code."
---

> AI-Memory 导入自 Matt Pocock skills（原项目标注为开发中）。只作为流程参考；不自动运行、安装、上传、推送或发送。/技能名到本目录找 skill-技能名.md。需要项目权限或工具时，单独核实并遵守当前任务授权。

# Perfect Docs

Measure a docs site against this target: every gap is a finding, and every change moves the site toward it. The target holds for any language and any docs tool. Each **automated check** below says what it must guarantee; the project picks the tool.

## Vocabulary

Use these words exactly, each in this one sense.

- **Learn**: the reader's first journey through the library. It names the problems the library solves, then teaches every **concept** in **learning-graph** order.
- **Quick start**: the shortest path from install to working code, for one **mode** of use.
- **Mode**: a distinct way to use the library, such as a CLI and a library API, or one framework among several.
- **Guide**: one task, titled the way a developer searches for it.
- **Reference**: one **entry** per public export, written by hand.
- **Concept**: an idea a reader must hold to use the library. Its **home** is a heading in Learn.
- **Learning graph**: concepts as nodes, with an edge from A to B when B makes sense only after A. It has no cycles.
- **Forward mention**: a mention of a concept before its home in reading order. It is a cycle in the learning graph.
- **Home**: the one place a fact lives. Every other place links to it.
- **Entry**: the Reference heading for one export. Its anchor is the export's name.
- **Aside**: a collapsible block in Learn that holds depth a first-time reader can skip.
- **Fold**: lines of a code example hidden until the reader expands them.

Say **concept** where "topic" or "idea" might come to mind, and **entry** where "API doc" might.

## The sections

The site has three sections, and each owns one kind of fact:

| Section   | Owns                                                       | Links out to                              |
| --------- | ---------------------------------------------------------- | ----------------------------------------- |
| Learn     | what each concept is, why it exists, the order to learn it | Reference, on every export mention        |
| Guides    | the steps and choices of one task                          | Learn for concepts, Reference for exports |
| Reference | what each export does                                      | Learn, for the concept behind it          |

A fact lives in exactly one home. Every other page that needs it links there, with at most a one-line gloss. A change to a behaviour is then a one-place edit, and the site cannot contradict itself.

Every site has a quick start for each mode of use, first in the navigation, before Learn. A quick start takes the shape of a Guide (see [`guides.md`](#bundle-guides-md)): it ends with working, checked code and teaches nothing, so every concept links to its home in Learn and every export to its entry.

The quick starts, Learn and Reference are complete: every mode has a quick start, every concept has a home in Learn, and every public export has an entry in Reference. Guides are extra and never needed for completeness.

## Topic files

Read a topic file when the work touches that area.

- [`learn.md`](#bundle-learn-md): turning the learning graph into a reading order, breadth and depth, the problem-first arc, asides.
- [`guides.md`](#bundle-guides-md): choosing Guide topics and the shape of a Guide.
- [`reference.md`](#bundle-reference-md): the shape of an entry, and the coverage check.
- [`examples.md`](#bundle-examples-md): concise examples, folds, and the examples check.
- [`links.md`](#bundle-links-md): cross-link rules, the link check, the URL list and redirects.
- [`style.md`](#bundle-style-md): the prose style, glossary terms, and the style review.

## Automated checks

Each runs in CI and fails the build on a violation.

1. **Examples**: every code block is checked by the project's compiler or type checker against the current source. See [`examples.md`](#bundle-examples-md).
2. **Coverage**: every public export has an entry, and every entry names a public export. See [`reference.md`](#bundle-reference-md).
3. **Cross-links**: every export mention in Learn and Guides links to its entry, and every entry links to Learn. See [`links.md`](#bundle-links-md).
4. **Links**: every internal link and anchor resolves. See [`links.md`](#bundle-links-md).
5. **Redirects**: every page or anchor that leaves the URL list has a redirect or alias. See [`links.md`](#bundle-links-md).

What no check can judge (reading order, the problem each section opens with, the prose) is the job of the **style review** in [`style.md`](#bundle-style-md).

## 同文件附录：原参考与模板

<a id="bundle-agents-openai-yaml"></a>
### agents/openai.yaml

~~~~
interface:
  display_name: "Perfect Docs"
  short_description: "The target state for a docs site"
~~~~

<a id="bundle-examples-md"></a>
### examples.md

# Examples

The docs are code-heavy. Every example is concise: it shows the problem it solves and nothing else.

## Folds

Lines that are not the point (imports, setup, types the reader has met) are folded, not deleted. The reader sees the focus and can expand the rest. The full example, folds included, is what the examples check compiles.

## The examples check

Every code block is checked in CI by the project's own compiler or type checker, against the current source. A rename in the code then fails the docs build, not the reader.

A code block meets the check in one of two ways:

- **Checked in place**: the docs tool extracts the block and checks it.
- **Included from a file**: the block is a region of a real file in the repo that is already checked or tested.

Checking is the requirement; running is a bonus. An example that also runs, doctest-style, is welcome.

The only blocks the check skips are blocks explicitly marked as not code: shell commands, program output, pseudo-code. The mark is explicit on each block.

<a id="bundle-guides-md"></a>
### guides.md

# Guides

A Guide is one task, titled the way a developer searches for it: "Add retries to a fetch call", "Test code that uses X". Guides bring readers in from search, and serve developers who already know what they want to do.

## Choosing topics

Take topics from real questions: issues, discussions, chat, search terms. A topic chosen by walking the API belongs in Reference instead.

## Shape

1. **The end result**, stated in one or two lines.
2. **What it assumes**: links to the Learn sections the reader needs.
3. **Steps with code.** Each step is an action and the code for it.
4. **The complete result**: the full, checked example, with folds where it is long.

A quick start has the same shape. Its end result is the first working code in one mode, and it assumes no Learn section.

A Guide explains no concept. Every concept links to its home in Learn, and every export mention links to its entry in Reference (see [`links.md`](#bundle-links-md)).

<a id="bundle-learn-md"></a>
### learn.md

# Learn

Learn turns a graph into a line. The learning graph has every concept as a node, with an edge from A to B when B makes sense only after A. The hard work is choosing which concepts come first and which sit together in one section.

## Map the learning graph

Before writing or restructuring Learn, sketch the learning graph in your working notes: every concept, and the concepts each one needs first. The graph is a thinking tool. It stays in your notes and is never committed or checked.

The graph has no cycles. A **forward mention** is a cycle: it relies on a concept the reader meets later. Order the sections so each concept's home comes before its first use. Where a forward mention survives every ordering, keep it to a name and a link, and count it as a cost to remove later.

## Order the sections

- **Group related concepts.** Concepts that share a problem or are used together share a section.
- **Go broad first.** Early sections give the reader a sense of the whole: several concepts at a shallow depth.
- **Go deep later.** Later sections return to a concept for its detail.
- **Go deep early on an unlocking concept.** When one concept unlocks most of the rest, teach it in depth early.

The first section names the problems the library solves and why the reader needs it. It is the only place in the docs that sells.

## The problem-first arc

Every section runs this arc. It is an arc, not a template: the headings are free, and a broad section can run it once for a group of concepts.

1. **The problem.** Something the reader tries to do, in their words. Show it with code that hurts without the concept. A problem can also be conceptual, or a **gap**: something the reader expects the platform or another tool to fill. Name the gap.
2. **The concept.** Introduce it as the solution, by its glossary term. Link to the concepts it builds on.
3. **The concept working.** A concise example that solves the problem. See [`examples.md`](#bundle-examples-md).
4. **What it unlocks.** A line that points to the sections that build on it.

## Asides

Depth a first-time reader can skip goes in an **aside**: a collapsible block, closed by default. Leaves of the learning graph and edge cases are typical asides. A returning reader opens it; a first-time reader keeps their place in the line.

## Homes

Each concept's home is a heading in Learn. A concept does not need its own page or chapter, but its heading has a stable anchor, because Reference, Guides and the rest of Learn link to it.

<a id="bundle-links-md"></a>
### links.md

# Links

The sections are cross-linked rigorously, and every link is checked.

## Cross-link rules

- **Learn and Guides to Reference**: every inline-code mention of a public export links to its entry. Every mention, not only the first.
- **Guides to Learn**: every concept a Guide relies on links to its home in Learn.
- **Reference to Learn**: every entry links to at least one Learn heading.

The cross-links check fails the build on an unlinked export mention in Learn or a Guide, and on an entry with no link to Learn.

## The link check

Every internal link resolves to a page that exists, and every anchor to a heading that exists. A broken link or anchor fails the build.

## The URL list and redirects

The repo commits a list of every published URL: every page and every heading anchor. The build regenerates it, so a rename shows up as a diff in review.

The redirects check compares the regenerated list with the committed one:

- A page that leaves the list needs a redirect to its new home.
- An anchor that leaves the list needs an alias on its new heading. A server cannot redirect a fragment.
- A page or anchor with no new home (a deleted export) redirects to its nearest parent page.

Redirects and aliases stay for good. A link in an old tweet or answer keeps working.

<a id="bundle-reference-md"></a>
### reference.md

# Reference

Reference describes what each public export does, for a reader who already understands the library. It is written by hand, as native pages of the docs site: it cross-links freely and takes whatever shape serves the reader. It is never generated from doc comments.

## Entries

Each public export has exactly one **entry**: a heading whose anchor is the export's name. An entry holds:

1. **The signature**, as a checked code block (see [`examples.md`](#bundle-examples-md)). When the signature changes, the build fails until the entry is updated.
2. **What it does**: parameters, the return value, and the errors it raises.
3. **Links to Learn**: at least one, to the concept behind the export.

An entry describes. The why and the teaching live in Learn, behind a link.

Things with no export (configuration files, CLI flags, environment variables) get hand-written entries too. Each needs a coverage check against the place its options are defined.

## The coverage check

The check runs both ways:

- It lists the package's public exports from its entry points, with the language's own tooling (the compiler, a module graph). Every export with no entry fails.
- It lists every entry. Every entry whose name is not a public export fails, so a rename or a deletion cannot leave a stale entry.

"Public" means what the package exposes to its users, not every symbol in the source. The check reads the code's exports, never its comments.

<a id="bundle-style-md"></a>
### style.md

# Style

The docs speak in simple, declarative English: short sentences, one idea each, stated as fact. They name things with the terms in the repo's `GLOSSARY.md`, spelled and cased exactly as it defines them, and use each term in one sense everywhere. Learn draws its concepts from the glossary without mapping to it one to one.

Selling belongs to Learn's first section only. Every other page states what is true.

## The style review

An agent reviews every changed page against the target: this file, the problem-first arc in [`learn.md`](#bundle-learn-md), and the one-home rule in [`SKILL.md`](skill-perfect-docs.md). Each finding names the line and the rule. The review covers what no automated check can judge:

- a sentence that hedges, or holds two ideas;
- a term used outside its glossary sense, or a synonym where the glossary has a term;
- a fact restated where it should link to its home;
- a section that skips the problem, or a forward mention a different order would remove.

## 原项目 MIT 许可证

MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
