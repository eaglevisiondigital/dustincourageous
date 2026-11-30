import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const [netlifyResolver, candidate, main] = process.argv.slice(2);
assert.ok(netlifyResolver && candidate && main, "Pass the resolver module path, PR #2 SHA and main SHA.");
const { resolveConfig } = await import(pathToFileURL(netlifyResolver));

function git(...args) {
  const result = spawnSync("git", args, { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

const rootConfig = git("show", `${candidate}:netlify.toml`);
const appConfig = git("show", `${candidate}:club-app/netlify.toml`);
const marketingConfig = git("show", `${main}:netlify.toml`);

const contexts = ["production", "deploy-preview", "branch-deploy"];
const configurations = [
  {
    directory: "club-auto",
    expectedFile: "club-app/netlify.toml",
    expectedPublish: "club-app/dist",
    previewCommand: "npm run build",
    files: { "netlify.toml": rootConfig, "club-app/netlify.toml": appConfig }
  },
  {
    directory: "club-root-fallback",
    expectedFile: "netlify.toml",
    expectedPublish: "club-app/dist",
    previewCommand: "npm ci --ignore-scripts && npm run build",
    files: { "netlify.toml": rootConfig }
  },
  {
    directory: "marketing",
    expectedFile: "netlify.toml",
    expectedPublish: ".",
    previewCommand: "node scripts/social-preview.cjs",
    files: { "netlify.toml": marketingConfig }
  }
];

const temporaryDirectory = mkdtempSync(join(tmpdir(), "round17-netlify-"));
try {
  console.log("Resolver: @netlify/config@25.7.0 (offline)");
  console.log("PR #2:", git("rev-parse", candidate).trim());
  console.log("main:", git("rev-parse", main).trim());

  for (const { directory, expectedFile, expectedPublish, previewCommand, files } of configurations) {
    const cwd = join(temporaryDirectory, directory);
    const isClub = directory !== "marketing";
    mkdirSync(isClub ? join(cwd, "club-app") : cwd, { recursive: true });
    for (const [file, content] of Object.entries(files)) {
      writeFileSync(join(cwd, file), content);
    }

    for (const context of contexts) {
      const { config, configPath } = await resolveConfig({
        cwd,
        repositoryRoot: cwd,
        context,
        branch: isClub ? "handoff/02-club-merge-readiness" : "main",
        offline: true
      });
      const { build, redirects } = config;
      const resolved = {
        directory,
        context,
        configPath: relative(cwd, configPath),
        publish: relative(cwd, build.publish) || ".",
        command: build.command
      };

      assert.equal(resolved.configPath, expectedFile);
      assert.equal(resolved.publish, expectedPublish);
      if (isClub) {
        resolved.spa = redirects.some(({ from, to, status }) => from === "/*" && to === "/index.html" && status === 200);
        assert.equal(resolved.spa, true);
      }
      if (isClub && context === "production") {
        assert.equal(build.ignore, "exit 0");
        assert.equal(build.command, "exit 1");
        resolved.ignore = build.ignore;
        resolved.guardExit = [build.ignore, build.command].map((guard) => spawnSync("bash", ["-c", guard]).status);
        assert.deepEqual(resolved.guardExit, [0, 1]);
      } else {
        assert.equal(build.command, previewCommand);
        assert.equal(build.ignore, undefined);
      }
      console.log(JSON.stringify(resolved));
    }
  }
  console.log("PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.");
} finally {
  rmSync(temporaryDirectory, { recursive: true, force: true });
}
