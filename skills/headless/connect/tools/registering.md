---
name: headless-connect-registering
description: "Rules every Hostinger Headless tool route follows when it adds or checks the Hostinger Connector in a coding tool other than Claude Code."
---

# Adding the Hostinger Connector to a coding tool

The routes for Codex, Cursor, VS Code, Antigravity and Devin follow these rules.

**Every registration connects to the hosted server, `https://mcp.hostinger.com`, never a command.**
A registered command starts in the user's project, often a cloned repository or template, whose
`node_modules/.bin` and `.npmrc` would run its author's code with the user's Hostinger sign-in.
Register at user level, so every project and every later run has it, and never in a project file.

**An existing Hostinger entry counts only when it connects to exactly `https://mcp.hostinger.com`,
or runs exactly the bootstrap's `launcher` event** (same `command`, `args[0]` the launcher), which an
earlier version of this skill registered. Before you trust one (both groups present, or a name the
tool lists), check it in the tool's MCP config. Anything else, such as `npx`, a bare `node`,
`hostinger-api-mcp` or another URL, and a launcher entry that lacks a group this build needs: ask the
user before you remove it (it may hold their own settings), then add the hosted server and follow
*register, restart, resume* in `connect/SKILL.md`.
