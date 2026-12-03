# Japanese pronunciation

**Documented fact — verified 2026-10-14.** The [Japanese sections of the phonemizer documentation](https://github.com/openutau/OpenUtau/wiki/Phonemizers#ja-presamp-japanese-vcv--cvvc) distinguish Presamp, CVVC, and VCV behavior. Identify the installed bank before choosing among them.

| Bank/workflow | Guidance |
|---|---|
| CV with direct alias input | Default can use direct bank aliases; inspect continuity and available samples |
| VCV | JA VCV converts kana syllables to contextual aliases and can fall back to CV |
| CVVC | JA CVVC inserts transitions; it does not inherit every Presamp setting |
| Mixed CV/VCV/CVVC | JA Presamp supports these forms, with documented fallbacks and supported `presamp.ini` sections |

Use hiragana where required. Presamp can convert matching romaji under its replacement rules; do not assume every phonemizer performs that conversion. Preserve Japanese text and intended mora/rhythm mapping. A hint may bypass contextual alias conversion in these Japanese phonemizers, so inspect its actual output rather than applying English hint habits.

For melisma, use the selected phonemizer's documented extension convention and verify the resulting vowel/transition. Do not use English multisyllabic-word distribution as a Japanese syllabification rule. Read generated aliases at phrase boundaries and after rests; pronunciation context can involve neighbors outside the selected notes.

## Morae, text, and phrase boundaries

**Artistic suggestion:** Review intended Japanese morae against the score before entering lyrics. Small kana, long vowels, nasal endings, and gemination are not safely handled by allocating one Unicode character per note. Preserve the requested text and rhythm; clarify whether the task is transliteration, translation, or pronunciation cleanup when those results differ.

For a held vowel distinguish extending the same sound from rearticulating another syllable. At rests or disconnected notes, contextual VCV/CVVC aliases can differ from continuous singing. Inspect the actual transition before copying an alias from the middle of another phrase. A phonetic hint can bypass the plugin's contextual conversion; use it for a verified alias decision rather than as a blanket “more precise” input mode.

**Documented fact — verified 2026-10-14.** The [installed Japanese Presamp implementation](../../../OpenUtau.Plugin.Builtin/JapanesePresampPhonemizer.cs) is the relevant source for supported presamp rules and alias selection. The CVVC/VCV plugins are distinct implementations, not interchangeable configuration readers. Bank-specific special sounds, breaths, endings, and appends must come from that bank's documentation/aliases. There is no character-wide breath spelling or universal suffix.

If kanji text is provided, establish the intended reading before assigning kana; identical characters can have different readings in context. Do not infer unsupported readings or normalize away the user's word choice. For other languages and mixed-language tracks read [language routing](language-routing.md).

Apply lyrics first, wait for the current generation, then inspect phonemes/diagnostics before local alias or envelope corrections. Follow the [shared MCP workflow](../../openutau-ai/references/mcp-workflow.md). Available append suffixes and voice colors come from the exact bank's configuration, not the character name. For Teto-specific Japanese libraries, read [Teto Japanese](../../openutau-kasane-teto/references/teto-japanese.md).
