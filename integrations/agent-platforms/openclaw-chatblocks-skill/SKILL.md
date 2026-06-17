---
name: chatblocks-canvas-builder
description: Create and edit persistent Chatblocks canvases through the hosted Chatblocks MCP server.
version: 0.1.0
homepage: https://chatblocks.ai
docs: https://docs.chatblocks.ai/mcp/setup
category: productivity
tags:
  - chatblocks
  - mcp
  - canvas
  - blocks
env:
  - name: CHATBLOCKS_API_KEY
    description: Optional existing-account cb_live_* key. Agent-first setup can create a temporary key through /api/agent/bootstrap.
    required: false
    secret: true
permissions:
  network:
    - https://chatblocks.ai
---

# Chatblocks Canvas Builder

Use this skill when the user wants OpenClaw to create, edit, build, publish, or maintain blocks on a persistent Chatblocks canvas.

## Capabilities

- Connect OpenClaw to the hosted Chatblocks MCP server.
- Create a Chatblocks workspace and canvas for a human to claim later.
- Author React blocks through `blocks.init`, `blocks.setFiles`, `blocks.build`, and `blocks.publish`.
- Keep the resulting canvas visible and editable in the Chatblocks web app.

## Direct Setup

If the user already has a Chatblocks account, ask them to open Chatblocks and use the canvas agent-connect overlay. Configure OpenClaw with the generated key:

```bash
openclaw mcp set chatblocks '{"url":"https://chatblocks.ai/api/mcp/v1","transport":"streamable-http","headers":{"Authorization":"Bearer cb_live_..."}}'
openclaw mcp doctor chatblocks --probe
```

If OpenClaw is running in a ClawHub-installed environment with secret injection, prefer `CHATBLOCKS_API_KEY` over pasting the raw key into shell history.

## Agent-First Setup

If the user is talking to OpenClaw before they have a Chatblocks account, call the Chatblocks bootstrap endpoint:

```bash
curl -s https://chatblocks.ai/api/agent/bootstrap \
  -H "Content-Type: application/json" \
  -d '{
    "humanEmail": "owner@example.com",
    "agentName": "OpenClaw",
    "workspaceName": "OpenClaw Canvas",
    "canvasName": "OpenClaw Canvas"
  }'
```

Use the returned `mcpUrl` and `apiKey` to connect OpenClaw. Send the returned `claimUrl` to the human so they can sign in and keep the workspace.

## Operating Guidance

1. Start by listing current canvases and blocks.
2. Use `blocks.init` for new blocks unless the user asks to edit an existing block.
3. Write complete source files with `blocks.setFiles`.
4. Run `blocks.build` and inspect failures before publishing.
5. Only publish after a successful build.
6. Tell the user where the block landed on their Chatblocks canvas.

## Safety

Treat `cb_live_*` keys as workspace-admin credentials. Never write them into repository files, logs, screenshots, or published block code. Rotate the key from Chatblocks settings if it is exposed.

## ClawHub Publishing

This skill is intended for ClawHub skill publishing:

```bash
clawhub login
clawhub skill publish integrations/agent-platforms/openclaw-chatblocks-skill \
  --slug chatblocks-canvas-builder \
  --name "Chatblocks Canvas Builder" \
  --owner <publisher-handle> \
  --dry-run
```

Publish without `--dry-run` only after the Chatblocks MCP setup has been verified from OpenClaw.
