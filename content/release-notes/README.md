# Release Notes — Authoring Guide

Each release note is one markdown file in this folder.

## File name = URL
`2026-07-30-scout-v1-4.md` → vantryx.com/release-notes/2026-07-30-scout-v1-4
Use the pattern `YYYY-MM-DD-short-slug.md` (lowercase, hyphens, no spaces).

## Required header (frontmatter)
Every file starts with this block:

    ---
    title: "SCOUT v1.4 — Faster offline synthesis"
    date: 2026-07-30
    products: [SCOUT]          # any of: SCOUT, RELAY, Platform (list)
    summary: "One or two sentences shown on the index page and in link previews."
    draft: false               # true = hidden everywhere (site, RSS, sitemap)
    ---

    Markdown body starts here. Headings (##), lists, tables, code blocks,
    links, and images all work. Raw HTML is ignored (security).

## Publish
Add the file → commit → push → deploy (same flow as any site change).

## Take down
Set `draft: true` (or delete the file) → push → deploy.

## Edit
Edit the file → push → deploy.
