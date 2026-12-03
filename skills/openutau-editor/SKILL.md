---
name: openutau-editor
description: Inspect and edit OpenUTAU tracks, vocal parts, notes, selection, tempo and meter through guarded MCP transactions; import MIDI/audio and manage project opening and saving. Use for score and editor operations, with pronunciation and vocal tuning handled by their topic skills.
---

# OpenUTAU editor

Read [shared MCP workflow](../openutau-ai/references/mcp-workflow.md) before live work. For musical structure and transactions read [editor contract](references/editor-contract.md); for files, imports, opening, and saving read [project lifecycle](references/project-lifecycle.md).

Establish inspection versus editing and the intended selection, part, track, or project scope. If a selection-scoped request has no selected entities, resolve the intended target instead of expanding to the whole song. Empty selection is not implicit project scope.

Inspect current units and context, prepare a bounded edit, preview when useful, and apply through revision-guarded MCP. Preserve neighboring notes and accompaniment. Reuse runtime IDs through their valid session; after project replacement reread everything needed for the new task.

Separate score structure from pronunciation and performance. Read [lyrics](../openutau-lyrics-phonemization/SKILL.md) for syllable mapping and [tuning](../openutau-tuning/SKILL.md) for pitch/vibrato. Verify the resulting score before claiming completion. Saving is a separate action from committing an editor transaction.
