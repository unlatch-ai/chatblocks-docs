# Second-Wave Agent Evaluation

Date: 2026-06-17

This note records the second-wave agent decision after implementing first-party OpenClaw, Hermes, and Poke support.

## Recommendation

Keep the first-wave picker focused on OpenClaw, Hermes, and Poke. Add second-wave profiles only after a current setup snippet and distribution surface are verified end to end.

Near-term candidates:

| Agent | Status | Why |
| --- | --- | --- |
| Amazon Q Developer | Candidate | Official MCP support exists for CLI and IDE, including remote HTTP servers. Good enterprise reach, but distribution is more admin/config oriented than marketplace driven. |
| Cline | Candidate | Strong MCP audience and marketplace-shaped discovery. Needs current hosted HTTP header setup verification before top-level promotion. |
| Kilo Code | Candidate | Similar VS Code audience to Cline; marketplace/discovery story looks promising but should be validated separately. |
| Goose | Candidate | MCP-based extension model and desktop/CLI audience. Needs current extension directory and remote HTTP behavior verification. |
| OpenCode | Candidate | Popular terminal agent with config-driven MCP. Useful profile candidate, but less obvious marketplace acquisition path. |
| Gemini CLI | Watch | MCP support is useful, but current product/distribution direction appears volatile enough to keep under "Other" until the replacement/long-term CLI surface settles. |
| VS Code/GitHub Copilot | Watch | Huge reach and MCP configuration support, but user intent is usually repo editing. Promote only if Chatblocks has a clear "persistent canvas from IDE" story. |
| Continue/Zed | Watch | Keep under generic MCP until their discovery surfaces justify top-level profile treatment. |

## Current first-wave fit

- OpenClaw: ClawHub hosts skills and plugins. A Chatblocks skill is the smallest useful artifact because runtime integration is hosted MCP.
- Hermes: supports HTTP MCP servers via `mcp_servers.<name>.url` and `headers`, so a catalog entry can be mostly configuration plus usage guidance.
- Poke: Kitchen recipes bundle onboarding context and integrations; the CLI supports adding remote MCP servers with an API key, so a Kitchen recipe is the correct distribution object.

## Sources checked

- OpenClaw skills: https://docs.openclaw.ai/tools/skills
- OpenClaw ClawHub: https://docs.openclaw.ai/clawhub
- Hermes MCP docs: https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp
- Hermes MCP config reference: https://hermes-agent.nousresearch.com/docs/reference/mcp-config-reference
- Poke recipes: https://poke.com/docs/creating-recipes
- Amazon Q Developer MCP docs: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/qdev-mcp.html
