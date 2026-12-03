# OpenUTAU-AI skill collection verification

Date: **2026-10-14**, Europe/Berlin. Repository baseline: `3f4a54b428bad768d5cadc8351202b6f99e03fc2`.

## Deliverables and scope

Eight English skills are available under [skills](../../skills/openutau-ai/SKILL.md): router, editor, voicebanks, lyrics/phonemization, tuning, render/export, troubleshooting, and Kasane Teto. Seventeen focused references accompany the eight entrypoints. English and Japanese guidance are separate. All topic entrypoints link directly to the shared MCP workflow and work without the router being loaded first.

The general-topic expansion adds detailed score timing and map replacement, same-batch references, imports/project lifecycle, engine compatibility, dictionary/input-family routing, phrase pronunciation and tuning passes, expression-curve preservation, render job/output handling, and layered diagnosis. Optional source-script conversion is deferred; no unverified source grammar is specified.

No application implementation, contracts, or public APIs were changed. No skills were installed or published, no bank assets were bundled, and no live edit, preview edit, render, export, playback, or project lifecycle operation was performed. The skill collection references repository contracts and source; preserve the collection and repository-relative resources together when reviewing it. Preparing a portable installed package is a separate task.

## Automated checks

| Check | Result and boundary |
|---|---|
| Supported `skill-creator/scripts/quick_validate.py` | All eight skill folders pass frontmatter, naming, and unfinished-scaffold validation |
| [Authoring tests](../../tools/openutau-ai/test/skills.test.mjs), `node --test test/skills.test.mjs` from `tools/openutau-ai` | 55 passing tests: 25 resource-link checks, 26 schema-valid tool examples, invalid-edit checks, schema-versus-runtime boundary check, invalid file/render argument checks, and fixture result-shape check |
| `npm run check:contracts` from `tools/openutau-ai` | Pass; generated contracts match the checked-out source |
| Bundled MCP adapter `tools/list` | 27 tools; every published input schema matches the corresponding checked-out schema; all 26 examples also validate against those published schemas |

The system and bundled Python lacked PyYAML. PyYAML 6.0.3 was placed in a temporary validation-only package directory and supplied through the validator process's `PYTHONPATH`; global Python configuration and repository dependencies were not changed.

The schema checks use the repository's existing Ajv 2020 dependency and do not call the editor. Incorrect `add_notes.items`, `update_notes.notes`, invented renderer fields, IPA alphabet, absent override generation, invalid MIDI tone, and missing write guards are rejected. File/render checks also reject raw-path imports/saves, guessed sample-rate/MP3 arguments, invalid handle purpose, and negative render positions. A one-tick note demonstrates that wire-schema acceptance is broader than runtime validity: the inspected planner requires at least ten ticks. Valid placeholder examples do not establish live ownership, permissions, musical suitability, or renderer success.

The bundled adapter was launched only for schema discovery and closed afterward. No calls from that check reached the editor. The deployment reports app version `0.0.0.0`; schema agreement does not prove binary/source commit identity. Full application regression suites were not rerun for this documentation and isolated authoring-test change.

## Read-only installation observations

**Observed installation behavior:** One ready API-v1 editor was discovered. Initial reads showed an unconfigured track. After the user opened a project and singer, fresh project/capability/singer/selection reads showed a new project session, edit revision 3, resolution 480, tempo 120 BPM, and one track with Teto selected and loaded. Runtime IDs were refreshed rather than reused across the session change.

The singer is listed as Classic with Japanese display metadata. The track's active renderer is WORLDLINE-R, its phonemizer is Default, and it has no vocal parts or selected notes at the recorded read. These facts establish selected setup, not an identified English/Japanese bank or rendered quality. Selecting Default was the user's existing state; the authoring work did not change it.

The active capability response includes `vel` as Numerical, range 0–200, default 100; `clr` has only the empty color option. Other controls include dynamics, pitch deviation, formant/gender, breathiness, and tension curves. These are this track's descriptors, not universal bank presets. Discovery found 73 phonemizers, including EN X-SAMPA. Alphabet and detailed compatibility metadata in the phonemizer listing are explicitly unknown.

Calls used: `openutau_list_instances`, `openutau_get_project`, `openutau_get_selection`, `openutau_get_capabilities`, `openutau_list_singers`, and `openutau_list_phonemizers`. The singer API does not supply bank language, aliases, subbanks, recording pitches, or private bank paths; these remain unresolved. No filesystem search for the user's installed bank or sample analysis was performed.

## Author-reviewed scenarios

These are walkthroughs of the authored instructions against requests and synthetic response excerpts, not independent model execution or live mutation tests. [Review fixtures](../../tools/openutau-ai/test/fixtures/skill-review-scenarios.json) are deliberately minimal, authored examples, not captured production responses. The automated fixture test verifies known tools and envelope structure only; expected actions below were reviewed manually.

| Scenario | Reviewed outcome |
|---|---|
| Direct invocation of any topic skill | Its own entrypoint supplies the shared-workflow link and conditional topic references; no router prerequisite |
| “Make Teto sing this in English,” Japanese metadata only | Teto → bank identification → English reference only after bank evidence; do not infer language or use Default for automatic English-CVVC word input |
| “Use Teto's Japanese whisper append” | Japanese reference → exact installed colors/aliases; do not apply append suffixes to an English bank |
| “Tune my Synthesizer V Teto voice” | Identify the distinct product and explain the collection's UTAU/OpenUTAU boundary; no guessed interoperability |
| `hello`, `+`, `+~` across three notes | Separate progression to the next syllable from holding the final syllable; inspect generated allocation |
| Bracketed UI pronunciation hint | Use bracket-free MCP `phoneticHint` and the selected phonemizer's alphabet |
| Expired paginated snapshot | Discard partial pages, restart the read, and acquire current revision before writing |
| Intervening user edit or replaced project | Rebind/reread/replan; preserve user work, do not force stale data |
| Uncertain write | Query the original operation ID before a possible identical retry; no blind duplicate |
| Native pending proposal / denied file target | Respect approval/access results; do not claim edits or bypass folder grants |
| Stale generation or missing alias | Inspect exact completed generation and ownership, then make a supported local correction separately |
| Unsupported expression | Inspect descriptors and report the unavailable effect |
| Failed/cancelled render, or success text without artifact | Inspect actual job status and artifact evidence; a successful lookup is not successful rendering |
| Tune low/middle/high phrases | Preserve the existing melody and intervals by default; evaluate only authorized short comparisons |
| Prior octave-shift/sample-pitch experiments | Keep them experimental; no official pitch range or fixed formant claim |
| Unknown input-script grammar | Identify the grammar/units before conversion; conversion skill remains deferred |
| Selection-scoped edit with no selection | Resolve intended entities; do not broaden to the entire project |
| Local tempo change in an existing tempo map | Preserve unaffected map events; do not replace the whole map with the constant-map fixture |
| MIDI merge into existing accompaniment | Decide placement/destination and tempo adoption; preview without assuming imported tempo should win |
| New/open request with unsaved work | Preserve native Save/Cancel/discard decision, then bind a new session only after success |
| External resampler requested with WORLDLINE-R | Explain native Classic engine configuration; no invented renderer-setting MCP field |
| ARPAsing hint supplied to X-SAMPA | Route through the identified input system rather than treating English symbols as universal |
| Mixed-language track | Inspect plugin/bank support; no invented per-note phonemizer field |
| Visible lyric changed on a note with a hint | Preserve or deliberately remove the persisted hint and verify both returned fields |
| Local dynamics change on an existing part curve | Merge unaffected points because curve edits replace the curve |
| Successful render marked stale | Report the captured revision; do not deliver it as current-state audio |
| Later stem target fails | Inspect/report already written approved outputs; no assumption of atomic multi-file cleanup |

## Evidence and remaining acceptance work

**Documented facts:** Current publisher and upstream sources were reviewed during planning on this date. The [source index](../../skills/openutau-ai/references/source-index.md) links those sources and distinguishes them from fork contracts. EN X-SAMPA's word/syllable versus held-syllable markers were checked against the installed implementation; bracket-free MCP hints, override generations, runtime expression support, and replacement behavior were checked against the planner.

For the general expansion, the current FAQ, USTX, resampler, DiffSinger, ENUNU/NNSVS, and voicebank documentation were revisited. The local import/lifecycle/job, ARPAsing/VCCV/Presamp, and voicebank-config implementations were inspected. Implementation-specific guidance includes preview import journaling boundaries, whole-map and curve replacement, exact override-clear scope, derived stem filenames, and possible partial user export files. These were inspected semantics, not freshly performed live musical experiments.

**Measurement:** No recorded F0 or audio-quality measurements were performed. The reviewed primary sources did not establish a mandatory optimum pitch range for the English Teto bank.

**Artistic suggestions:** Pitch/vibrato and timing example values are illustrative, conditional choices. They were checked for schema shape and inspected implementation ranges, not auditioned or established as preferred presets.

Editing/revert with intervening user work, real-bank phonemization, auditory pronunciation, and actual rendering still require a separately authorized disposable project with the exact identified bank. The existing [implementation test report](TEST_REPORT.md) describes fixture coverage for those mechanisms; it is prior evidence and was not rerun or promoted to real-bank quality proof here. No live listening or independent model-based behavioral test is claimed.
