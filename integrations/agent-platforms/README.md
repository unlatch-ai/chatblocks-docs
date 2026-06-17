# Chatblocks Agent Platform Distribution

This directory holds ready-to-submit artifacts for first-party Chatblocks distribution on agent platforms.

## First wave

- `openclaw-chatblocks-skill/` - ClawHub skill draft. OpenClaw skills are `SKILL.md` bundles and ClawHub is the public registry for skills and plugins.
- `hermes-mcp-catalog-entry.yaml` - Hermes optional MCP catalog draft. Copy this into `optional-mcps/chatblocks/manifest.yaml` in the NousResearch Hermes repo for submission.
- `hermes-upstream-header-support.patch` - Minimal Hermes parser patch required for HTTP catalog manifests that need custom headers.
- `poke-kitchen-recipe.json` - Poke Kitchen recipe draft. Poke Kitchen recipes bundle onboarding context with required integrations, including remote MCP servers.
- `../../context7.json` - Context7 indexing configuration for a public docs mirror or private-source indexing.

These files are submission assets, not runtime code. Direct runtime support lives in the Chatblocks app through hosted MCP setup and `/api/agent/bootstrap`.

## Live platform status

Checked on June 17, 2026:

- ClawHub search has no existing Chatblocks listing. Publishing is account gated behind GitHub sign-in, with separate Publish Skill and Publish Plugin surfaces.
- OpenClaw publishing supports `clawhub skill publish <folder> --slug <slug> --name <name>` and a `--dry-run` preview before release.
- Hermes optional MCP entries live under `optional-mcps/<name>/manifest.yaml` in the public `NousResearch/hermes-agent` repo.
- Hermes runtime config supports HTTP `headers`, but the current catalog parser does not copy `transport.headers` from manifests into saved `mcp_servers` config. Chatblocks needs the included upstream patch, or users must add the Authorization header manually after catalog install.
- Poke Kitchen redirects to login before recipe creation. The docs describe a web Kitchen flow plus `npx poke@latest mcp add <url> -n <name> -k <api-key>` for MCP integration setup.
- Context7 quick submission expects a GitHub repository URL. Because this monorepo is private, Chatblocks should either publish a public docs-only mirror, use Context7 private sources on a Pro/Enterprise workspace, or submit a future public SDK/CLI/integration repo.

## Publishing checklist

1. Verify the direct Chatblocks setup path with the current public app.
2. Create a fresh workspace and key through the in-app connect wizard.
3. Verify `tools/list`, `blocks.list`, `blocks.init`, `blocks.setFiles`, `blocks.build`, and `blocks.publish` from the target agent.
4. Verify `/api/agent/bootstrap` from the target agent if the platform supports agent-first account creation.
5. Publish the artifact through the target platform account.
6. Add the live marketplace/catalog/recipe URL back into the Chatblocks docs.

## Platform submission steps

### OpenClaw / ClawHub

ClawHub publishing requires an authenticated publisher account:

```bash
clawhub login
clawhub skill publish integrations/agent-platforms/openclaw-chatblocks-skill \
  --slug chatblocks-canvas-builder \
  --name "Chatblocks Canvas Builder" \
  --owner <publisher-handle> \
  --dry-run
```

After the dry run passes, repeat without `--dry-run` and include a changelog. If ClawHub rejects install-time MCP registration in a skill, promote the artifact to a plugin or bundle that performs the registration step explicitly.

### Hermes

Open a PR against `NousResearch/hermes-agent` that adds:

```text
optional-mcps/chatblocks/manifest.yaml
```

Use `hermes-mcp-catalog-entry.yaml` as the file contents. The draft uses hosted HTTP MCP with a `CHATBLOCKS_API_KEY` secret and default-enables the core canvas authoring tools.

Before or alongside that PR, submit `hermes-upstream-header-support.patch`. Without it, Hermes prompts for `CHATBLOCKS_API_KEY` but does not persist the Authorization header from the manifest into `~/.hermes/config.yaml`.

### Poke

Publishing requires a Poke account with Kitchen access:

1. Sign in to Poke.
2. Add the Chatblocks MCP integration through the web integrations UI or the CLI.
3. Create a Kitchen recipe using `poke-kitchen-recipe.json` as the source draft.
4. Verify agent-first bootstrap and existing-account setup.
5. Publish the recipe and record the generated `https://poke.com/r/<referralCode>` link.

### Context7

Context7 should point at public, technical source material rather than the whole private monorepo. Preferred path:

1. Publish a docs-only repository or mirror containing `apps/docs`, `integrations/agent-platforms`, and `context7.json`.
2. Submit that public repository through Context7's library submission UI.
3. Claim the library if needed and keep `context7.json` in the mirrored repo root.

If a private-source Context7 workspace is available, index this monorepo directly with the same `context7.json`. Do not expose private application source solely for Context7; the useful agent material is the docs, MCP setup, tool reference, and platform integration artifacts.

## Research sources checked

- OpenClaw skills: https://docs.openclaw.ai/tools/skills
- OpenClaw ClawHub: https://docs.openclaw.ai/clawhub
- OpenClaw ClawHub publishing: https://docs.openclaw.ai/clawhub/publishing
- OpenClaw skill format: https://docs.openclaw.ai/clawhub/skill-format
- Hermes MCP: https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp
- Hermes MCP config reference: https://hermes-agent.nousresearch.com/docs/reference/mcp-config-reference
- Hermes optional MCP catalog: https://github.com/NousResearch/hermes-agent/tree/main/optional-mcps
- Poke recipes: https://poke.com/docs/creating-recipes
- Poke MCP servers: https://poke.com/docs/mcp-servers
- Amazon Q MCP: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/qdev-mcp.html
- Context7 library owners: https://context7.com/docs/adding-libraries
