#!/usr/bin/env tsx
/**
 * CI freshness check for apps/docs/mcp/tool-reference.mdx.
 *
 * Reads the committed file, re-runs the generator
 * (apps/web/scripts/gen-mcp-tool-ref.ts), and diffs the result. Fails
 * with exit code 1 if they differ.
 *
 * Run: pnpm --filter @chatblocks/docs gen:check
 */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, "..", "mcp", "tool-reference.mdx");
const REPO_ROOT = resolve(__dirname, "..", "..", "..");

const before = readFileSync(OUT_PATH, "utf8");

// Invoke the generator via pnpm. execFileSync (no shell) avoids the
// command-injection surface flagged by the repo's pre-write hook.
execFileSync(
  "pnpm",
  ["--filter", "@chatblocks/web", "gen-mcp-tool-ref"],
  { cwd: REPO_ROOT, stdio: "inherit" },
);

const after = readFileSync(OUT_PATH, "utf8");

if (before !== after) {
  console.error(
    "\n❌ MCP tool reference is stale.\n" +
      "   apps/docs/mcp/tool-reference.mdx no longer matches the\n" +
      "   tool registrations at apps/web/src/lib/mcp/server.ts.\n\n" +
      "   Fix: pnpm --filter @chatblocks/web gen-mcp-tool-ref\n" +
      "        git add apps/docs/mcp/tool-reference.mdx && commit",
  );
  process.exit(1);
}

console.log("✅ MCP tool reference is up to date.");
