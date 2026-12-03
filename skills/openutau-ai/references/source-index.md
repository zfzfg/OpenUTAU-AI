# Evidence and source index

Verification date: **2026-10-14**. Fork baseline: `3f4a54b428bad768d5cadc8351202b6f99e03fc2`. Recheck changing documentation and live schemas before use. A matching checkout does not prove the deployed executable was built from it; the observed app reports version `0.0.0.0`.

## Evidence labels

- **Documented fact:** Supported by contracts, inspected implementation, upstream documentation, or publisher material. Identify which authority establishes it.
- **Observed installation behavior:** Seen in this environment; no claim that every installation behaves the same way.
- **Measurement:** Obtained with a stated method and artifact. Sample F0 is not musical tessitura or an optimum synthesis range.
- **Artistic suggestion:** An optional choice to evaluate against musical intent and listening; never a required bank specification.

Keep dates and source links near consequential claims. Read references only when their subject matters. Do not promote project comments, forum preferences, character profiles, or prior experiments to bank specifications.

## Fork contracts and semantics

| Source | Use |
|---|---|
| [Editor API](../../../docs/ai/EDITOR_API_V1.md), [tools](../../../contracts/automation/v1/tools.json), [edits](../../../contracts/automation/v1/edit.schema.json), [errors](../../../contracts/automation/v1/errors.json) | Callable shapes, identities, guards, units, recovery |
| [Editor service](../../../OpenUtau.Core/Automation/EditorAutomationService.cs), [edit planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs) | Resolve runtime behavior and schema/implementation differences |
| [AI overview](../../../docs/ai/README.md), [native sidebar](../../../docs/ai/NATIVE_SIDEBAR.md) | External MCP, native approval/access, lifecycle, file handles |
| [Test report](../../../docs/ai/TEST_REPORT.md) | Existing automated coverage and live/audio limitations |
| [Imports](../../../OpenUtau.Core/Automation/SongImportService.cs), [lifecycle](../../../OpenUtau/Automation/AutomationLifecycleService.cs), [jobs](../../../OpenUtau/Automation/AutomationJobManager.cs) | Import previews/maps, file-bound outputs, render snapshot/job behavior, partial stem output |

## Upstream and publisher sources

| Source | Use |
|---|---|
| [Getting Started](https://github.com/openutau/OpenUtau/wiki/Getting-Started) | Score, pitchbend, vibrato, and phoneme-envelope concepts |
| [Phonemizers](https://github.com/openutau/OpenUtau/wiki/Phonemizers) | Bank-specific lyric input; load relevant language sections |
| [Expressions](https://github.com/openutau/OpenUtau/wiki/Expressions-%28Flags%29) | Parameter meaning; live renderer descriptors decide support/ranges |
| [Resamplers and Wavtools](https://github.com/openutau/OpenUtau/wiki/Resamplers-and-Wavtools) | Rendering components and manifests |
| [Singer Settings](https://github.com/openutau/OpenUtau/wiki/Singer-Settings-and-Requirements), [character.yaml](https://github.com/openutau/OpenUtau/wiki/tech-note-%E2%80%90-character.yaml) | Bank metadata, default phonemizer, alias mappings and colors |
| [Voicebank Development](https://github.com/openutau/OpenUtau/wiki/Voicebank-Development) | Concatenative versus neural bank concepts |
| [DiffSinger](https://github.com/openutau/OpenUtau/wiki/DiffSinger-support), [ENUNU/NNSVS](https://github.com/openutau/OpenUtau/wiki/ENUNU-NNSVS-Support) | Bank/model/vocoder requirements and engine-dependent controls |
| [FAQ](https://github.com/openutau/OpenUtau/wiki/FAQ), [USTX](https://github.com/openutau/OpenUtau/wiki/USTX-file-format) | Native setup troubleshooting and serialized/offline project concepts |
| [Music and phonetics](https://github.com/openutau/OpenUtau/wiki/tech-note-%E2%80%90-music-is-music,-phonetics-is-phonetics-(also-why-you-don't-need-legacy-plugins)) | Distinguish score and generated pronunciation |
| [Official Teto UTAU libraries](https://kasaneteto.jp/utau/) | English CVVC, Japanese libraries/appends, distinct products |
| [EN X-SAMPA source](https://github.com/openutau/OpenUtau/blob/master/OpenUtau.Plugin.Builtin/EnXSampaPhonemizer.cs), [local version](../../../OpenUtau.Plugin.Builtin/EnXSampaPhonemizer.cs) | Alias fallbacks and installed implementation |

For a request about distributing voicebank recordings or commercial-use terms, consult the current [publisher terms](https://kasaneteto.jp/guidelines/voice.html); they have not been legally interpreted by this collection. No recordings or voicebank packages are included.

The initial read-only observation found one Classic Teto singer with Japanese metadata and EN X-SAMPA available. These are installation observations, not proof that the bank is Japanese or English. See [verification record](../../../docs/ai/SKILL_VERIFICATION.md) for updated live checks, validation scenarios, and remaining gaps.

The general-topic expansion also checked the local ARPAsing, English VCCV, Japanese Presamp, voicebank configuration, import, lifecycle, and render-job implementations on this date. Routing now covers editor, voicebanks, pronunciation, tuning, render/export, troubleshooting, and Teto. Optional script conversion remains outside the collection.
