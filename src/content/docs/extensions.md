---
title: Extensions
description: Install themes and snippet packs from the marketplace, or build and publish your own.
order: 7
---

![The installed extensions list](/demos/extensions.png)

## Installing extensions

Open the Extensions panel from the Activity Bar to browse the marketplace. Today the marketplace offers **themes** and **snippet packs**. Install with one click — an installed theme appears in Settings → Appearance and a snippet pack shows up in autocomplete straight away, with no restart.

Enabling or disabling an extension defaults to your global (User) setup, but you can override that per-workspace — turn an extension off for just one project without touching its global state everywhere else. A **Reset** action drops the override and goes back to inheriting your global setting.

Extensions downloaded from the marketplace are treated as plain data: SDE Code reads a theme's colors and a snippet pack's snippet files, and never runs code from a marketplace download.

## What the extension system supports

The extension system itself can describe much more than themes and snippets. The extensions that ship with SDE Code use it to provide:

- **Language servers** (`contributes.languageServers`) — completion, hover, and diagnostics for a language
- **Debug adapters** (`contributes.debugAdapters`) — the Debugger for a language
- **Language definitions** — syntax highlighting for a new language
- **Commands**
- **Walkthroughs** — a step-by-step onboarding checklist with its own completion tracking, shown on the Welcome page alongside the built-in getting-started checklist
- **AI providers**, **AI tools**, and **context providers** — new model backends, new agent-callable capabilities, and extra context for AI queries

Installing extensions that run code, such as language servers, debug adapters, and AI tools, from the marketplace is not available yet. Doing that safely needs a sandbox for third-party code, so for now those capabilities come built into the app.

## Building your own

For **themes** and **snippet packs**, the Extensions panel's Publish tab has guided, step-by-step creator wizards: pick colors (or describe the theme you want and let AI generate a palette) with a live preview for themes, or fill in prefix/body/description entries for a snippet pack. Then publish straight from the wizard.

## Publishing

Once ready, publish straight from the Extensions panel's **Publish** tab — it packages your extension and uploads it to the marketplace under your account, validated against your authenticated publisher identity. You need to be signed in to publish.
