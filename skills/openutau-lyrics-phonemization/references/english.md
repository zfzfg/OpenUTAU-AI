# English pronunciation

**Documented fact — verified 2026-10-14.** [EN X-SAMPA documentation](https://github.com/openutau/OpenUtau/wiki/Phonemizers#en-x-sampa-english-x-sampa-phonemizer) supports Teto English and distinguishes syllable progression from holding a syllable. The installed [syllable phonemizer](../../../OpenUtau.Plugin.Builtin/SyllableBasedPhonemizer.cs) recognizes `+~` and `+*`. Apply these conventions to that phonemizer, not indiscriminately to every English bank.

## Words, syllables, and held vowels

Prefer readable English words. Put a multisyllabic word on its first note; use `+` on subsequent notes to distribute its syllables. Use `+~` or `+*` to hold a syllable across another note. For a three-note rendering of “hello” with an extra held final syllable, start with `hello`, `+`, `+~`, then inspect the actual generated allocation. The word and hint determine pronunciation; extension notes determine how it spans the score.

ARPAsing and other English phonemizers have their own input alphabets, dictionaries, and alignment conventions. Read their relevant section of the [phonemizer documentation](https://github.com/openutau/OpenUtau/wiki/Phonemizers). Do not move X-SAMPA hints into an ARPAbet bank or select Default for automatic word-based English CVVC pronunciation.

For bank-family selection and dictionary precedence read [language routing](language-routing.md). For a complete phrase correction read [pronunciation workflow](pronunciation-workflow.md). Dictionary/hint symbols, generated aliases, and the bank's recorded units are different representations: a correct word-to-symbol conversion can still require bank-specific alias fallbacks.

## Word meaning, boundaries, and dictionary scope

**Artistic suggestion:** Resolve heteronyms and intended stress from sentence meaning before hinting a word. Preserve spelling, contractions, names, and the user's chosen accent where feasible. If a name or borrowed word is absent from the dictionary, establish the intended pronunciation and check the bank's available contrasts; do not substitute a different word for convenience.

Inspect onset clusters, final consonants, and phrase-boundary transitions separately. A final consonant extending toward a following note is not necessarily an incorrect word allocation. Before changing note durations, distinguish intended vowel timing from generated transition timing. Fast passages may need musical changes beyond pronunciation cleanup; disclose that boundary.

**Documented fact — verified 2026-10-14.** [Local ARPAsing dictionary loading](../../../OpenUtau.Plugin.Builtin/ArpasingPhonemizer.cs) uses plugin, singer, then base G2P fallbacks. [English VCCV](../../../OpenUtau.Plugin.Builtin/EnglishVCCVPhonemizer.cs) has its own YAML configuration and symbols. A dictionary filename or precedence rule from one phonemizer is not a universal English-bank rule. Use local hints for isolated changes; inspect exact loading behavior before an authorized reusable dictionary edit.

**Documented fact — verified 2026-10-14.** The [fork edit planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs) accepts bracket-free `phoneticHint` with alphabet `phonemizer`. UI notation such as `hello [h E l oU]` is distinct from the MCP hint value `h E l oU`. Universal IPA conversion is not implemented. The phonemizer's actual symbols and bank aliases remain authoritative.

## Examples

Read the [shared example convention](../../openutau-ai/references/mcp-workflow.md). These target existing user-requested notes; replace IDs and revision. `hello` / `+` / `+~` is a phonemizer allocation example, not a promise of perfect pronunciation.

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_LYRICS_ID",
    "label": "Map hello and its held final syllable",
    "operations": [{"type": "set_lyrics", "partId": "READ_PART_ID", "items": [{"noteId": "READ_FIRST_NOTE", "lyric": "hello"}, {"noteId": "READ_SECOND_NOTE", "lyric": "+"}, {"noteId": "READ_THIRD_NOTE", "lyric": "+~"}]}]
  }
}
```

Add a targeted hint only when intended pronunciation and bank support justify it:

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 8,
    "operationId": "NEW_UNIQUE_HINT_ID",
    "label": "Clarify the requested pronunciation of hello",
    "operations": [{"type": "set_phonetic_hints", "partId": "READ_PART_ID", "items": [{"noteId": "READ_FIRST_NOTE", "lyric": "hello", "phoneticHint": "h E l oU", "alphabet": "phonemizer"}]}]
  }
}
```

## Missing aliases and timing

Wait for current phonemes, inspect raw/current/mapped aliases, note ownership, timing, and diagnostics. Determine whether the issue is wrong bank/phonemizer, dictionary pronunciation, unavailable sample, or local timing. EN X-SAMPA contains bank-dependent fallbacks; do not infer the bank solely from a fallback name. Sources: [local EN X-SAMPA](../../../OpenUtau.Plugin.Builtin/EnXSampaPhonemizer.cs), [editor API](../../../docs/ai/EDITOR_API_V1.md), verified 2026-10-14.

Only then apply a supported local alias or timing correction in a separate transaction with the exact completed generation. This timing fixture assumes index 0 belongs to the read note; use the returned index and a justified value instead:

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 9,
    "operationId": "NEW_UNIQUE_TIMING_ID",
    "label": "Adjust the inspected consonant timing",
    "operations": [{"type": "set_phoneme_overrides", "partId": "READ_PART_ID", "phonemeGeneration": 3, "items": [{"noteId": "READ_FIRST_NOTE", "phonemeIndex": 0, "offsetTicks": -10}]}]
  }
}
```

That offset is an artistic example, not a pronunciation preset. Reread the result and render a short authorized comparison if needed. A dictionary-file change affects broader pronunciation and is not implied by fixing one word; local hints are preferable for isolated corrections. Do not turn actor-specific slurs into a global dictionary rule.
