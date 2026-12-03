# Bank identification and compatibility

**Documented fact — verified 2026-10-14.** Sources: [Singer Settings](https://github.com/openutau/OpenUtau/wiki/Singer-Settings-and-Requirements), [character.yaml](https://github.com/openutau/OpenUtau/wiki/tech-note-%E2%80%90-character.yaml), [Voicebank Development](https://github.com/openutau/OpenUtau/wiki/Voicebank-Development), and the [fork singer DTO](../../../OpenUtau.Core/Automation/EditorAutomationService.cs).

## Evidence to collect

| Question | Evidence |
|---|---|
| Which installed singer? | Runtime `singerId`, name, type, found/loaded state |
| Which actual product/version/language? | Publisher page, bank readme, character metadata; name alone is insufficient |
| CV, VCV, CVVC, ARPAsing, or another alias scheme? | Available `oto.ini` aliases, bank instructions, phonemizer documentation |
| Which colors and recording pitch mappings? | `character.yaml` subbanks, `prefix.map` where relevant, aliases and publisher documentation |
| Which phonemizer and renderer? | Track state, installed phonemizer IDs, live capabilities, bank/engine requirements |

The current `list_singers` response supplies `singerId`, `name`, `type`, `found`, and `loaded`; it supplies neither private paths nor bank language, alias inventory, subbanks, or recorded F0. `list_phonemizers` can explicitly report unknown alphabet/capabilities. Do not invent a bank-inspection MCP endpoint. Read a user-provided/otherwise permitted metadata path when available, or ask for the bank identity or native singer details. No recursive search of private folders is needed to guess missing fields.

Classic UTAU banks use recorded units and aliases; neural banks use their engine-specific models and requirements. A phonemizer's language label alone does not establish bank compatibility. Match the actual alias convention to documented phonemizer support. Generated diagnostics establish processing problems; absence of diagnostics does not establish native pronunciation quality.

`character.yaml` can define a default phonemizer and subbanks with color, prefix/suffix, and tone ranges. These describe alias/sample selection, not a mandatory musical range. Voice Color picks configured appends; it is not a generic timbre synthesis knob. Keep lyric text separate from alias suffixes when the bank already maps colors. Do not copy a suffix from a different bank or append package.

**Documented fact — verified 2026-10-14.** The inspected [edit planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs) accepts `singerId` and `phonemizerId` on `update_track`, not renderer settings. Renderer manifests can govern expression support; compare the [resampler documentation](https://github.com/openutau/OpenUtau/wiki/Resamplers-and-Wavtools) with active descriptors. After a singer change, inspect the renderer again rather than assuming the previous engine remains compatible.

## Guarded selection example

Read the [shared example convention](../../openutau-ai/references/mcp-workflow.md). Replace every identity and revision. This example applies only after identifying an English X-SAMPA-compatible bank and confirming the requested track change.

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_SINGER_ID",
    "label": "Select the identified English singer and phonemizer",
    "operations": [{"type": "update_track", "trackId": "READ_TRACK_ID", "singerId": "READ_SINGER_ID", "phonemizerId": "OpenUtau.Plugin.Builtin.EnXSampaPhonemizer"}]
  }
}
```

Use the ID returned by discovery in the installed environment, then wait for processing and inspect diagnostics. Missing banks or incompatible engines need a truthful setup report; they do not authorize installation or silent substitution.
