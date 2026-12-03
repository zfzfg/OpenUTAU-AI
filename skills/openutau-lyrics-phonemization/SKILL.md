---
name: openutau-lyrics-phonemization
description: Prepare OpenUTAU lyrics, map words and syllables to notes, handle melisma, and diagnose or correct generated pronunciation and missing aliases. Use the identified voicebank and phonemizer's conventions for English or Japanese singing.
---

# Lyrics and phonemization

Read [MCP workflow](../openutau-ai/references/mcp-workflow.md) before live work. Identify the bank and phonemizer first using [voicebanks](../openutau-voicebanks/SKILL.md) if uncertain.

For lyric allocation, neighboring context, diagnostics, and targeted corrections read [pronunciation workflow](references/pronunciation-workflow.md). For mixed or additional languages read [language routing](references/language-routing.md).

- For English word-based banks, read [English pronunciation](references/english.md).
- For Japanese CV/VCV/CVVC banks, read [Japanese pronunciation](references/japanese.md).
- For other languages, consult that phonemizer's primary documentation before editing; these references do not establish universal lyric conventions.

Read selected notes in musical order and neighboring pronunciation context. Preserve lyrics and rhythm unless the user requested their correction or replacement. Distinguish word text, syllable allocation, vowel extension, phonetic hints, and generated aliases. Do not distribute words mechanically when syllables do not match available notes; resolve the intended syllable/rhythm mapping.

Apply text/hint changes in a bounded transaction. Wait for the resulting phoneme generation and inspect diagnostics before any generation-dependent alias/timing correction. Keep corrections local to the problem. Report intelligibility judgments separately from processing success.
