---
name: openutau-voicebanks
description: Identify installed OpenUTAU voicebanks and assess language, aliases, phonemizer compatibility, renderer support, voice colors, and pitch mappings. Use for singer selection or synthesis setup; do not identify a bank's language from its display name.
---

# OpenUTAU voicebanks

Read the shared [MCP workflow](../openutau-ai/references/mcp-workflow.md) for live work, even when this skill is invoked directly. Read [bank identification](references/bank-identification.md) when compatibility or metadata is uncertain, and [engines and renderer compatibility](references/engines-and-renderers.md) when choosing Classic, WORLDLINE-R, DiffSinger, or ENUNU workflows.

List installed singers and phonemizers; inspect the target track and capabilities. Establish bank product, engine type, lyric language, alias format, available colors/pitch mappings, selected phonemizer, and active renderer. Mark unavailable fields unknown. Use permitted bank metadata or publisher references to resolve them; request the missing information only when it changes the decision.

Select a singer/phonemizer only within the user's requested scope and through guarded MCP edits. Do not infer language from Japanese metadata or infer configuration from tool connectivity. Recheck capabilities and phonemes after selection. Renderer selection and bank configuration are not exposed as generic fields in `update_track`; explain any required native configuration rather than inventing a tool.

For Teto, read [Kasane Teto](../openutau-kasane-teto/SKILL.md). For lyrics or tuning, use [pronunciation](../openutau-lyrics-phonemization/SKILL.md) or [tuning](../openutau-tuning/SKILL.md) as needed. Installation and direct bank-file editing require their own task scope; identification alone does not authorize them.
