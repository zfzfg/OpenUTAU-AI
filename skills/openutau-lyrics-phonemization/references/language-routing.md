# Language and input-system routing

**Documented fact — verified 2026-10-14.** Installed IDs/tags come from [phonemizer discovery implementation](../../../OpenUtau.Core/Automation/EditorAutomationService.cs). Behavior is grounded in the exact phonemizer, including [ARPAsing](../../../OpenUtau.Plugin.Builtin/ArpasingPhonemizer.cs), [English VCCV](../../../OpenUtau.Plugin.Builtin/EnglishVCCVPhonemizer.cs), [EN X-SAMPA](../../../OpenUtau.Plugin.Builtin/EnXSampaPhonemizer.cs), and [Japanese Presamp](../../../OpenUtau.Plugin.Builtin/JapanesePresampPhonemizer.cs). Use the [upstream documentation](https://github.com/openutau/OpenUtau/wiki/Phonemizers) to locate further language sections, then inspect the installed implementation if compatibility remains uncertain.

## English bank families

| Identified input/alias family | Candidate workflow | Boundary |
|---|---|---|
| ARPAsing diphones | Discovered EN ARPA with its ARPAbet-based dictionary/hints | Not an X-SAMPA hint alphabet |
| ARPAsing-derived expanded bank | EN ARPA+ when supported by its actual aliases/configuration | Do not select solely because “plus” sounds more capable |
| X-SAMPA English CVVC and supported related formats | EN X-SAMPA with word/syllable input | Actual recorded units and bank-specific fallbacks matter |
| Cz-style English VCCV | EN VCCV with its own symbols/configuration | Does not share every X-SAMPA or ARPAsing vowel label |
| Direct known aliases | Default | No automatic general word-to-phoneme conversion |

For an ARPAsing word such as `live`, a hint distinguishes the intended pronunciation: `l ih v` for the verb is not `l ay v` for the adjective. Preserve the requested word meaning. These symbols are conditional on a compatible ARPAsing workflow; do not send them unchanged to EN X-SAMPA.

The local ARPAsing implementation loads plugin dictionary, then singer dictionary, then its base G2P fallback. A singer-specific entry does not necessarily override a plugin entry. Different phonemizers can have different files and precedence; inspect the relevant implementation before suggesting a dictionary edit. Do not apply a plugin-level rewrite as an unnoticed fix for one singer.

## Japanese and additional languages

Use [Japanese guidance](japanese.md) for kana/direct aliases and CV/VCV/CVVC compatibility. German, French, Spanish, Korean, Chinese, and other phonemizers must match an actual compatible bank and documented text/script conventions. Availability of a language tag proves that the plugin is installed, not that a matching voicebank is present.

For German VCCV, for example, inspect [the local implementation](../../../OpenUtau.Plugin.Builtin/GermanVCCVPhonemizer.cs) and `de_vccv.yaml` conventions; do not translate an English hint alphabet by spelling alone. For unknown text/input systems first identify the language, bank format, phonemizer, and hint alphabet. Preserve diacritics and meaning during transcription or translation tasks.

## Mixed-language phrases

The current track selects one phonemizer through `update_track`; the edit schema exposes no per-note phonemizer field. A mixed-language bank/plugin may support the requested phrase; inspect its documented capabilities first. Otherwise separate tracks or parts on suitable tracks are arrangement changes, and require that scope. Merely changing displayed lyrics cannot add missing language recordings.

Cross-language phonemizers can approximate a target language with another language's samples. Label the approximation and check intelligibility; do not describe it as a native-language bank. Preserve timing and text where possible and report unavailable contrasts. Requests for translation, transliteration, or pronunciation adaptation are distinct: determine which result the user wants before altering the lyrics.
