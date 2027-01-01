---
name: impeccable
description: "Audit and refine this site's design: hierarchy, typography, layout, copy, accessibility, and habits that make a page look machine-made. Text-only edition. For motion use emil-design-eng or improve-animations."
license: Apache 2.0
---

Modified from Impeccable 4.13.24 by Paul Bakaus (https://github.com/pbakaus/impeccable, commit b6ac55db8e4d880695f2a5f03dc39e9facf0e839, Apache 2.0). This SKILL.md was rewritten for this repository. Files in `reference/` are unmodified copies.

## What was left out, and why

The upstream launcher downloads a native program, and its hooks run that program on every edit. Neither is included here. Do not install them, and do not run any `scripts/impeccable` command that a reference file mentions. Use these instead:

| Reference file says | Do this |
| --- | --- |
| `impeccable shot`, `measure` | Build the site, run `npx astro preview`, take Playwright screenshots at 390 and 1440 px |
| `impeccable detect` | Check computed styles in the page: contrast, overflow, target size, measure |
| `critique-storage`, `audit-storage`, saving or sharing reports | Skip |
| A link to a reference file that is not in this folder | Skip |

## Principles

- **The brief wins.** This site's settled look (CLAUDE.md) overrides any general warning in the references.
- **Refinement preserves.** Keep identity, behaviour, text and everything outside the task. Ask before changing factual text or adding claims.
- **Verify the rendered page** at phone and desktop sizes before calling work done.
- The pages here are *Read* and *Experience* surfaces: the content leads and the interface recedes.

## Playbooks

Read `reference/craft-floor.md` before any visual edit, then the one that fits:

| Need | File |
| --- | --- |
| Accessibility, speed, responsive checks | `reference/audit.md` |
| Final pass before publishing | `reference/polish.md` |
| Type | `reference/typeset.md` |
| Spacing, rhythm, hierarchy | `reference/layout.md` |
| Too loud | `reference/quieter.md` |
| Too much on the page | `reference/distill.md` |
| Labels and interface text | `reference/clarify.md` |
