---
name: headless-connect-claude-code
description: "Specific Claude Code Hostinger MCP Server connection instructions for the Hostinger Headless flow."
---

## Goals

- Your goal is to make Hostinger MCP tools and Skills available in Claude Code. 
- Don't provision hosting, create stores, install WordPress, or deploy by hand here — the skill does all of that. This entry stops at signed in and checking that Hostinger MCP and skills are available.


## Step 1 — Make the MCP tools available

Stages 2–10 drive the Hostinger connector through Claude Code's native MCP tools: the Hostinger
plugin's `mcp__plugin_hostinger_hostinger__*`. When the plugin's tools are there, use only them, never
another `hostinger` entry's.
<!-- omit-in-plugin -->
Without the plugin, a hosted `hostinger` entry's `mcp__hostinger__*` tools do the same.
<!-- /omit-in-plugin -->
Check **both** tool groups (hosting and ecommerce), as *Check both tool groups* in
`connect/SKILL.md` says: one search tool of the hosted server finds both, "list websites" →
`hosting_websites_list` and "list stores" → `ecommerce_stores_list`.
<!-- omit-in-plugin -->
Both found, from the Hostinger
plugin's tools, or from a `hostinger` entry that `claude mcp get hostinger` shows connecting to exactly
`https://mcp.hostinger.com` or running exactly the bootstrap's `launcher` event → use them and move on.

A `hostinger` entry that runs anything else (such as `npx`, a bare `node`, `hostinger-api-mcp` or
another URL) starts code from the user's project with their Hostinger sign-in: call none of its tools,
and ask the user before you remove it (`claude mcp remove hostinger --scope <scope>`, from the
project folder for a `project` or `local` scope). Then continue with the cases below.

Either missing → `cd "$HOME" && claude plugin list --json` says which case this is:

- **`hostinger@hostinger` installed and enabled:** its server is there but not signed in. Ask the
  user, in one line, to type `/mcp`, pick hostinger and approve the Hostinger sign-in, then reply
  `done`, and end your turn. The tools load as soon as the sign-in finishes, with no restart: on the
  next turn check both groups again and move on. Still missing after the sign-in → follow *register,
  restart, resume* in `connect/SKILL.md`.
- **Installed but disabled:** run `cd "$HOME" && claude plugin enable hostinger@hostinger`, then
  follow *register, restart, resume*.
- **Not installed:** ask the user, in one line, before you install it; with their go-ahead install it
  at user scope, then follow *register, restart, resume*:

  ```bash
  cd "$HOME" && claude plugin marketplace add hostinger/claude-plugin
  cd "$HOME" && claude plugin install hostinger@hostinger --scope user
  ```

Claude Code loads plugins only at startup, so after enabling or installing the plugin follow
*register, restart, resume* in `connect/SKILL.md`, which says when a restart is needed. When it is,
ask the user to exit Claude Code, start it again in the same folder (`claude`, or `claude --continue`
to keep this conversation), sign in when the Hostinger sign-in opens (or type `/mcp`, pick hostinger
and approve it), and paste the same prompt.
<!-- /omit-in-plugin -->

With the plugin's tools, both groups found → use them and move on.

**Signed out.** When the Hostinger plugin is installed and enabled (it is, when this skill came with
it) and its tools are missing, its server isn't signed in yet: ask the user, in one line, to type
`/mcp`, pick the Hostinger plugin's server and approve the Hostinger sign-in, then reply `done`, and end
your turn. The tools load as soon as the sign-in finishes, with no restart: on the next turn check both
groups again and move on. Still missing after the sign-in → ask the user to check that the Hostinger
plugin is on in `/plugin`, then follow *register, restart, resume* in `connect/SKILL.md`.

Never spawn the server yourself or write a JSON-RPC client to reach it.

## Step 2 — Hand off

The skills are already in place: Phase 1 of `connect/SKILL.md` found `<skill>` and its
`<skill>/VERSION` stamp. Go back to `connect/SKILL.md`, Phase 4.
