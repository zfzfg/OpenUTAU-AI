# Projects, imports, and saving

**Documented fact — verified 2026-10-14.** Sources: [editor API](../../../docs/ai/EDITOR_API_V1.md), [tools](../../../contracts/automation/v1/tools.json), [lifecycle service](../../../OpenUtau/Automation/AutomationLifecycleService.cs), [import service](../../../OpenUtau.Core/Automation/SongImportService.cs), and [USTX documentation](https://github.com/openutau/OpenUtau/wiki/USTX-file-format).

## Open versus import versus save

Opening a project replaces the active document and invalidates old project identities/handles. MIDI or audio import adds content to the current document through undoable commands. Saving writes the current guarded project through a validated output handle. These are different user intents; do not open a different song merely to add its instrumental.

Use the native Save/Cancel lifecycle for new/open operations. Leave `discardChanges` unset unless discarding is explicitly authorized. A cancelled lifecycle request is not an opened project. After success call `get_project` to bind the new session and reacquire scope and entities.

USTX is the serialized project format; it contains score and settings but does not embed every external bank, renderer, or audio dependency. File-relative references and runtime MCP IDs are different concepts. Consult serialization documentation for offline investigation, while using live transactions for live editor changes. Do not edit an active USTX on disk and assume the editor reflects it.

## Registered inputs

Paths must be absolute and within a released root. Use a matching purpose: `project`, `midi`, or `audio`. Registration returns a `fileHandle`; it is not a permanent reusable path capability. File replacement, expiration, or project replacement requires registration again. A rejected path must be resolved through native access settings or an already released destination.

Illustrative path only; replace it with the user's actual approved file:

```json
{
  "tool": "openutau_register_input_file",
  "arguments": {"instanceId": "READ_INSTANCE_ID", "path": "C:\\ApprovedWorkspace\\melody.mid", "purpose": "midi"}
}
```

MIDI import needs decisions about placement, destination track(s), and tempo adoption. `importTempo: true` can replace tempo/meter maps; do not enable it merely because the file contains tempo. Preview first when merging a complex arrangement. A target track can merge imported parts onto that track; inspect overlaps and voice allocation. At this baseline the import implementation supports up to 5,000 notes and 32 MIDI tracks and rejects SMPTE time division.

```json
{
  "tool": "openutau_import_midi",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_MIDI_PREVIEW",
    "fileHandle": "READ_REGISTERED_MIDI_HANDLE",
    "trackId": "READ_DESTINATION_TRACK",
    "positionTicks": 1920,
    "importTempo": false,
    "preview": true
  }
}
```

This is an import preview, not committed notes. Use a fresh operation ID and current guards for a later apply request. The inspected preview path does not journal a committed operation; after a journaled mutation, reusing an ID with a different payload creates an idempotency conflict. MIDI does not establish singer, pronunciation, or performance quality.

Audio import creates a Wave part with a project-relative placement. At this baseline positive audio of up to two hours is supported. Choose the alignment origin from the user's arrangement; do not infer bar-one alignment from a filename. Audio does not automatically follow a new tempo or transpose with MIDI notes. Inspect placement/duration after import.

```json
{
  "tool": "openutau_import_audio",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_AUDIO_IMPORT",
    "fileHandle": "READ_REGISTERED_AUDIO_HANDLE",
    "positionTicks": 0,
    "preview": false
  }
}
```

## Output and overwrite

Resolve the requested absolute save path with purpose `project`, then pass its `outputHandle` to `save_project`. Existing targets require an explicit overwrite decision at resolution and save. Do not set overwrite merely to avoid an error. Atomic saving and fingerprint checks belong to the editor; do not bypass them with shell writes.

```json
{
  "tool": "openutau_resolve_output_target",
  "arguments": {"path": "C:\\ApprovedWorkspace\\song.ustx", "purpose": "project", "overwrite": false}
}
```

```json
{
  "tool": "openutau_save_project",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 8,
    "operationId": "NEW_UNIQUE_SAVE_ID",
    "outputHandle": "READ_RESOLVED_PROJECT_HANDLE",
    "overwrite": false
  }
}
```

Read the response's committed path/revision. A save is neither a rendered WAV nor proof that the song will render on a machine without its dependencies. For timeout recovery query the operation before retrying; for audio deliverables use [render/export](../../openutau-render-export/SKILL.md).
