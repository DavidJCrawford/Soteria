---
type: Guide
title: The website
description: How the Soteria site at the repo root renders this bundle as a self-study learning site.
tags: [meta, site]
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
---

# What it is

The Soteria repo has two parts:

- **The repo root is the site.** It is the front end learners use: a static site that renders this bundle as a self-study path through cyber security.
- **`brain/` is this bundle.** It is the single source of truth for the content. The site reads the concept markdown and frontmatter; nothing is duplicated into the site by hand.

Edit a concept here and the site picks it up. See the repo root `README.md` and `docs/` for how to run and deploy the site itself.

# What the site uses from the bundle

- **Concept bodies and frontmatter**: title, description, tags, `status`, sources and footnotes.
- **The `lesson:` block** (objectives, practice, self-check, next steps), rendered as a training panel. See [conventions](/about/conventions.md).
- **Trust and freshness**: the OKF `status`, whether the concept has a `verified` entry, and the `stale_after` review date.
- **Folder structure**: domains come from the top-level folders, including `qualifications/`, `bodies-of-knowledge/` and `standards/`.

# History

An earlier Astro site rendered the bundle when it was a private personal brain. It has been retired; the Soteria site at the repo root replaces it.
