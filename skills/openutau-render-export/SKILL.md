---
name: openutau-render-export
description: Render OpenUTAU preview audio, selected stems, or mixdown; verify asynchronous job artifacts, manage requested playback, and export through approved output handles. Use when the user needs audible results or audio files from the live editor.
---

# Render and export

Read [shared MCP workflow](../openutau-ai/references/mcp-workflow.md) and [render jobs and output](references/render-jobs.md).

Resolve preview versus saved export, vocal-only versus accompaniment mix, selected tracks/parts, and the requested timeline range. Check singer, phonemizer readiness, diagnostics, renderer, and mute/solo context. Use explicit track IDs and project-relative ranges when output scope matters.

Start the revision-guarded job and report terminal status truthfully. Verify artifact provenance and actual audio properties before delivery. Play only when requested or part of the authorized audition; playback is separate from exporting. Treat cancellation as a request until confirmed. If the job fails, use [troubleshooting](../openutau-troubleshooting/SKILL.md).
