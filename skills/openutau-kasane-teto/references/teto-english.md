# Teto English UTAU

**Documented fact — verified 2026-10-14.** The [official library page](https://kasaneteto.jp/utau/) identifies the English UTAU bank as CVVC. [EN X-SAMPA documentation](https://github.com/openutau/OpenUtau/wiki/Phonemizers#en-x-sampa-english-x-sampa-phonemizer) explicitly supports it. The publisher's Japanese explanation is summarized here in English; this is not an official translated manual.

Identify the actual English library/version using permitted bank metadata. Discover its runtime singer ID and the installed EN X-SAMPA phonemizer ID. Do not reject an English bank because its display name is Japanese, or assume every singer called Teto is this bank. Custom re-otoed/repackaged banks require checking their actual aliases rather than applying the original-bank guidance blindly.

Use the [English lyric reference](../../openutau-lyrics-phonemization/references/english.md) for word-first input, syllable progression, held syllables, hints, and correction examples. Choose EN X-SAMPA for the identified compatible word-based workflow, rather than Default direct-alias input. Preserve visible words and use local hints only where necessary.

**Documented fact — verified 2026-10-14.** The [local EN X-SAMPA implementation](../../../OpenUtau.Plugin.Builtin/EnXSampaPhonemizer.cs) includes Teto-related alias fallbacks conditioned on sample availability. These are phonemizer compatibility behavior, not instructions to rewrite every word or permanently substitute a phoneme. Inspect actual generated aliases and missing-alias diagnostics at the selected pitch.

Do not transfer Japanese append suffixes, Japanese-bank tone mappings, or Synthesizer V parameters into this bank. Start with original melody and neutral timbre; use short authorized phrase comparisons following [tuning](../../openutau-tuning/references/register-and-pitch.md). No mandatory optimal English-bank pitch range was established by the reviewed primary sources. Read [evidence limitations](evidence-and-limitations.md) before offering register advice.
