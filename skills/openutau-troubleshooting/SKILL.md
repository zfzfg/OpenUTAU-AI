---
name: openutau-troubleshooting
description: Diagnose OpenUTAU silence, pronunciation and missing-alias problems, stale editor state, unavailable singers or expressions, MCP connection/access errors, file-handle failures, and render-job failures. Use to isolate the failing layer before making a scoped correction.
---

# OpenUTAU troubleshooting

Read [shared MCP workflow](../openutau-ai/references/mcp-workflow.md) and [diagnostic playbook](references/diagnostic-playbook.md). Begin with read-only evidence: instance readiness, project/selection, capabilities, relevant diagnostics, phoneme state, or job status.

Distinguish transport, native provider, editor transaction, phonemizer, renderer, file access, and playback failures. Fix the smallest supported cause within the user's scope. Avoid reinstalling software, clearing caches, changing account settings, or rewriting the whole song as a first response.

On uncertain writes query the journal; on conflicts preserve current user work. State the evidence, the failing layer, the correction made or required, and what remains unverified. If blocked on configuration unavailable through MCP, give the concrete native step rather than guessing a tool.
