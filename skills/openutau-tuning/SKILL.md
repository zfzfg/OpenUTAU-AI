---
name: openutau-tuning
description: Tune an OpenUTAU vocal performance through pitch transitions, vibrato, register decisions, and renderer-supported expressions. Use for musical vocal tuning while preserving the requested melody, lyrics, rhythm, and accompaniment.
---

# OpenUTAU tuning

Read [MCP workflow](../openutau-ai/references/mcp-workflow.md) before live work and [register and pitch](references/register-and-pitch.md) for tuning choices and examples. For a complete phrase pass, expression curves, and listening criteria read [performance workflow](references/performance-workflow.md).

Establish whether faithful melody preservation or arrangement changes are authorized. Inspect existing pitch, vibrato, expressions, neighboring notes, active renderer, and capabilities before editing. Start with the existing key and intervals. Do not silently change register to fit a presumed bank optimum.

Choose representative phrases and make purposeful, limited changes. Transitions and vibrato should follow phrase shape and note duration; avoid one identical pattern across every note. Read supported expression descriptors rather than borrowing another renderer's flags. Curve edits can replace a complete existing curve; preserve unaffected points.

Use a short authorized before/after render when listening can resolve a choice. Verify source revision/range and report separately what was applied, processed, rendered, and judged by listening. For Teto read [bank-specific limitations](../openutau-kasane-teto/references/evidence-and-limitations.md); experimental register or formant settings are not universal prescriptions.
