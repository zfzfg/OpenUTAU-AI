# Pronunciation workflow and correction boundaries

**Documented fact — verified 2026-10-14.** Sources: [editor API](../../../docs/ai/EDITOR_API_V1.md), [edit planner and lyric mapping](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs), [syllable phonemizer](../../../OpenUtau.Plugin.Builtin/SyllableBasedPhonemizer.cs), and the selected language/phonemizer's documentation. Read [English](english.md) or [Japanese](japanese.md) for language-specific conventions.

## Allocate text before changing sound

Start from the exact requested text, note IDs in musical order, and intended syllables/morae. Keep a word's spelling distinct from its pronounced syllables and a note's sustained vowel. Punctuation is text context, not necessarily an alias. Do not strip apostrophes, hyphens, or non-ASCII characters unless the selected phonemizer's input rules or the user's text require it.

Make a temporary mapping of each selected note to intended text/syllable/extension. If the number of syllables and notes differs, distinguish an intended melisma from missing or surplus notes. Pronunciation cleanup normally preserves rhythm; adding notes, merging durations, or changing words is a separate musical decision. If that decision cannot be inferred from the user request, clarify the affected phrase rather than silently rewriting it.

Prefer explicit `set_lyrics.items` over bulk whitespace mapping for a reviewed phrase. The parser's whitespace splitting does not infer linguistic syllables or stress. Read adjacent notes and rests: a consonant may be attached to one note but timed before its vowel, and generated context can depend on neighbors outside selection.

The inspected `set_lyrics` path replaces the stored lyric string, which can also remove an existing persisted bracket hint. Preserve intended existing hints explicitly when changing visible words, or remove them deliberately when the old pronunciation no longer applies. `set_phonetic_hints` can retain the current visible lyric when its optional `lyric` field is omitted; an empty hint removes that hint. Read back both fields to verify the intended result.

## Diagnose with current state

After a text change wait for the exact resulting edit generation. Then inspect owning note IDs, phoneme indices, raw/current/mapped aliases, position/duration, preutterance/overlap, and diagnostics. Keep score rhythm and derived phoneme timing separate. An apparently early consonant may be normal anticipatory pronunciation; judge against the intended vowel onset and actual audio.

Use this bounded-wait fixture after replacing all context values:

```json
{
  "tool": "openutau_wait_for_phonemes",
  "arguments": {"projectSessionId": "READ_PROJECT_SESSION", "expectedEditRevision": 8, "partId": "READ_PART_ID", "timeoutMs": 5000}
}
```

```json
{
  "tool": "openutau_get_phonemes",
  "arguments": {"partId": "READ_PART_ID", "noteIds": ["READ_NOTE_ID"], "limit": 100}
}
```

Keep filters fixed while following pagination. The wait ending does not prove ready state; inspect status/generation. `get_phonemes` does not itself make stale aliases a safe basis for overrides.

## Choose the correction layer

| Evidence | Prefer |
|---|---|
| Entire phrase uses incompatible alias system | Identify/select compatible bank and phonemizer first |
| One word has wrong dictionary pronunciation | A local hint in the selected phonemizer's alphabet |
| One transition/sample is unavailable | Check documented fallback and actual bank alias/mapping before a local override |
| Consonants are intelligible but poorly timed | Local timing or supported velocity after inspecting phrase context |
| Repeated pronunciation exception across the user's intended scope | Consider an explicitly requested dictionary change, with scope and precedence understood |
| Short notes cannot carry intended syllables | Explain the musical allocation issue; do not hide it with extreme timing values |

Hints encode symbols, not arbitrary IPA unless that phonemizer actually accepts it. Alias overrides select synthesis units, not whole-word pronunciation. Do not replace readable lyric text with alias strings as a universal workaround. Existing persistent overrides must be reviewed after changing bank/phonemizer; they may no longer mean the same sound.

Alias/timing edits require the exact completed generation and note-owned index. Commit lyric, note timing, singer, or map changes first, then wait and submit dependent overrides separately. Read back actual timing because some deltas are clamped. `clear_phoneme_overrides` clears all overrides on specified notes; preserve unrelated work or disclose the granularity limitation.

## Phrase acceptance

Check lyric/mapping preservation, ready processing, diagnostics, and local override ownership. For an authorized short render assess first/last consonants, transitions over rests, vowel duration, word stress, and intelligibility. A zero-diagnostic result only means the inspected processing checks passed; it is not proof of idiomatic pronunciation. Report unavailable samples and approximated sounds rather than implying the bank can pronounce them authentically.
