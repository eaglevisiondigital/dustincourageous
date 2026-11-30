# Club browser runner read-back

**NAMED RECORD GAP — ENGINEER R21-5, original grouped runner child exit status.** The first shell started a subshell at each viewport, saved `$!`, and ran `wait "$pid" || status=1`, followed by `exit "$status"`. The outer shell returned `1` and printed all four `42 measured; zero document overflow, uncaught browser errors or console errors` lines. Each such line is emitted just before the browser context closes. The command recorded neither the PID-to-viewport mapping nor the status of each `wait`, and the shell is gone. The original output establishes the browser measurement lines and the aggregate exit only. The missing record is the per-PID wait status needed to attribute the aggregate result. [Original logs and recorded wrapper result](https://github.com/eaglevisiondigital/dustincourageous/blob/077a0a6971ad35a2b77c8a1eaf0338266f625b59/docs/audits/round21-r21-5/README.md#reproduction-and-fresh-output)

For the final viewport checks, each command launched the identical pinned fixture directly and captured Node’s exit status before any log display. There was no grouped wait. `git rev-parse HEAD` returned `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. The patched fixture matched the independently applied patch byte for byte and returned SHA-256 `54cdba216e66702a362b8edd63e301ad0d1fc0ef73ac6e8524804fc36cc29aef`. `curl -fsS http://127.0.0.1:5296/` returned HTTP `200` with `<div id="root"></div>`. [Exact fixture patch](club-audit.patch)

```sh
FIXTURE_SITE=http://127.0.0.1:5296 EVIDENCE_DIR=<output-directory> PLAYWRIGHT_MODULE=/opt/codex/cua_node/lib/node_modules/playwright-core/index.mjs CHECK_WIDTH=<width> node <patched-club-audit.mjs>
node_status=$?
printf 'Direct Node fixture exit=%s\n' "$node_status"
exit "$node_status"
```

| Width | App output | Direct Node exit |
| --- | --- | --- |
| 320 px | `phone-320 42 measured; zero document overflow, uncaught browser errors or console errors` | `0` [Output](club-320.log) |
| 390 px | `phone-390 42 measured; zero document overflow, uncaught browser errors or console errors` | `0` [Output](club-390.log) |
| 430 px | `phone-430 42 measured; zero document overflow, uncaught browser errors or console errors` | `0` [Output](club-430.log) |
| 1440 px | `desktop 42 measured; zero document overflow, uncaught browser errors or console errors` | `0` [Output](club-1440.log) |
