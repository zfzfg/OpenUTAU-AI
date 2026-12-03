# Engines, banks, and renderer compatibility

**Documented fact — verified 2026-10-14.** Sources: [voicebank development](https://github.com/openutau/OpenUtau/wiki/Voicebank-Development), [DiffSinger support](https://github.com/openutau/OpenUtau/wiki/DiffSinger-support), [ENUNU support](https://github.com/openutau/OpenUtau/wiki/ENUNU-NNSVS-Support), [resamplers/wavtools](https://github.com/openutau/OpenUtau/wiki/Resamplers-and-Wavtools), and [FAQ](https://github.com/openutau/OpenUtau/wiki/FAQ). These establish engine categories; runtime capabilities and bank documentation determine this installation's actual support.

## Separate the components

| Component | Responsibility | Evidence to inspect |
|---|---|---|
| Voicebank | Recordings/aliases or learned model(s), language, colors | Publisher instructions, actual bank metadata |
| Phonemizer | Converts lyric input and context into synthesis units/timing | Installed ID, bank format, input alphabet, generated results |
| Renderer | Runs the selected synthesis pipeline | Active track setting and supported expression descriptors |
| Resampler | For Classic workflows, processes recorded sample pitch/duration/timbre | Native engine configuration and executable manifest |
| Wavtool | For Classic workflows, joins processed sample units | Native engine configuration and compatibility |
| Neural vocoder/runtime | Converts model output and runs model inference | Engine/bank requirements, installed native settings |

Selecting one component does not prove the others work. A bank that loads but has no compatible renderer can still fail, and a phonemizer that parses words can still produce aliases absent from that bank.

## Engine decisions

Classic UTAU banks use recorded units. A Classic renderer can use an external resampler/wavtool pair. WORLDLINE-R is a separate integrated renderer and does not take an external resampler as though it were the Classic engine. If a user requests a specific external resampler, inspect native Classic engine configuration rather than inventing `update_track.renderer` or resampler fields. This distinction is documented in the [FAQ](https://github.com/openutau/OpenUtau/wiki/FAQ).

DiffSinger is a learned singing synthesis workflow with model/vocoder requirements. Some expression capabilities depend on the bank/model/vocoder, not only on renderer presence. Check the bank's installed configuration and available descriptors before proposing energy, pitch expressiveness, velocity, or color blending. The documentation's hardware/settings suggestions are setup options, not permission to download models, switch release channels, or change machine settings during ordinary song edits.

ENUNU/NNSVS banks also have their own models/runtime requirements; do not treat them as an `oto.ini` bank simply because the lyric language matches. Consult that bank's instructions and the current engine documentation. Do not claim a successful setup without a representative authorized render.

For each candidate produce a compact compatibility statement: identified bank/version and engine type; lyric language and input convention; discovered phonemizer ID; active renderer; required missing setup; verified versus unresolved aspects. Avoid universal lists of “best” engines; evaluate against the user's bank, requested sound, platform, and existing working setup.

## Colors, pitch maps, and metadata

**Documented fact — verified 2026-10-14.** The [local VoicebankConfig](../../../OpenUtau.Core/Classic/VoicebankConfig.cs) defines default phonemizer, subbanks, and filename-alias support; its `SymbolSet` description says it is not used by OpenUtau at this baseline. Treat a declarative symbol field as metadata, not proof of enforced compatibility.

Subbank tone ranges select recorded units and suffix/prefix mappings. Voice Color chooses an available append or mode; neutral color is typically the configured default, not necessarily a special named “normal” option. A color list containing only an empty option does not establish that extra append recordings are installed. A sample pitch mapping or tone-shift expression selects source material; it does not transpose score notes.

Bank metadata changes are broader than selecting a track singer. When explicitly asked to edit bank configuration, inspect the exact package, preserve unrelated mappings, use its supported format, and refresh/recheck the native singer. There is no generic MCP bank-file-edit operation. For routine singing tasks first use the installed mappings and report gaps.

## Expressions and portability

Resampler manifests describe supported flags, options, ranges, and filtering. The current active descriptors are the agent's executable contract. A flag named gender/breathiness/tension in one engine need not match another engine's behavior, direction, or range. Custom expressions can require native registration; `set_expressions` cannot invent a new descriptor.

Keep platform and external runtime requirements separate from musical quality. A working Windows executable does not establish macOS/Linux compatibility; a listed built-in engine does not prove its native dependencies are healthy. When moving a project, identify external audio, bank, models, vocoder, and renderer dependencies without redistributing them automatically.
