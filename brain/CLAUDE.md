---
type: Agent Instructions
title: Instructions for AI agents working in this bundle
description: Rules for Claude and other agents reading or editing the Soteria knowledge bundle.
tags: [meta]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
---

# What this is

The **Soteria knowledge bundle**, in OKF v0.2 format. It backs the Soteria learning site: the repo root is the site, and this `brain/` folder is its content and single source of truth. Scope is broad cyber security across all domains (the CISSP / NICE / CyBOK map), with offensive security, NZ/AU regulation and cyber-physical/OT as strong strands. See [about/scope.md](about/scope.md).

It is NOT a master-brain Obsidian vault: there is no `00 System/`, no `01 Inbox/Captures/`, and the capture → durable-note workflow does not apply. Read [about/conventions.md](about/conventions.md) before writing anything.

# Rules

1. Every `.md` file except `index.md` / `log.md` needs YAML frontmatter with a `type`.
2. Back factual claims with a `sources` entry and a footnote keyed by its `id`. Record where information came from.
3. Never add a `human:` actor to `verified` yourself. Only the human maintainer verifies. Agents write `generated: { by: claude-code/<model>, at: "<UTC timestamp>" }`. Always quote timestamps.
4. When you change a concept's content, update `generated.at`, and refresh `stale_after` if you re-checked the facts.
5. Do not silently overwrite a claim when new information conflicts with it. Keep the old claim, add the new one with its source, and describe the tension (or set `status: deprecated` on a superseded concept and link to the replacement).
6. Don't delete, rename or move concepts unless the maintainer asks. The concept ID is the path, so a rename breaks links.
7. When you add or remove a concept, update its folder's `index.md` and add an entry to the root `log.md`.
8. Use bundle-absolute links (`/practices/identity-and-mfa.md`).
9. Plain NZ English. No corporate jargon.
10. **This is public.** Never add an employer's name or internal matters, contributors' personal details, or anything confidential. Write for a general reader.

# Git

Soteria is a public repo. Commit straight to `main` with Conventional Commits (`feat(practices): ...`, `fix(australia): ...`, `docs: ...`).

# Refreshing stale content

To find concepts past their `stale_after` date: `grep -rH "^stale_after" --include='*.md' .` and compare against today. Re-research them, record the re-check in `log.md`, and bump `stale_after`.
