# Score structure and transaction design

**Documented fact — verified 2026-10-14.** Sources: [editor API](../../../docs/ai/EDITOR_API_V1.md), [edit schema](../../../contracts/automation/v1/edit.schema.json), [planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs), and [editor service](../../../OpenUtau.Core/Automation/EditorAutomationService.cs). Follow live limits and [common workflow](../../openutau-ai/references/mcp-workflow.md); the examples below use its `{tool, arguments}` fixture convention.

## Tracks, parts, notes, and scope

A track carries singer/phonemizer/renderer state and mixer settings. Parts place vocal or wave content on the project timeline. Vocal notes are positioned within a part. Moving a part moves its notes in project time without changing their part-relative starts; changing note positions instead changes their placement within that part. Moving a part to a different track can change synthesis because singer and phonemizer belong to the destination track.

Read selection separately from project state: detached piano-roll selection is supported, but active part/track and selected note IDs are not interchangeable. Read notes with enough neighboring context to spot overlapping notes, rests, or phrase boundaries. Sort musical work by part position and note position while retaining IDs. Array order or note pitch is not an identity.

| Intended change | Operation and consequence |
|---|---|
| Rename/color/mix a track | `update_track`; use dB for volume and -1…1 pan |
| Move/resize/rename vocal content | `update_part`; read note extents before shrinking |
| Create a vocal phrase | `add_part`, then `add_notes`; unique client references can connect them in one batch |
| Modify existing notes | `update_notes.items`; specify only requested fields |
| Delete content | `remove_notes`, `remove_part`, or `remove_track`; track deletion also removes its parts |
| Change visible lyrics | Explicit `set_lyrics.items`; do not confuse text splitting with phonemization |

Create independent monophonic vocal parts/tracks for simultaneous voices rather than assuming overlapping notes on one vocal line represent an intended chord. Diagnose existing overlap before changing it: it may be a transcription or a deliberate arrangement awaiting clarification. Musical guidance here is an artistic suggestion, not schema validation.

## Timing and maps

Ticks per quarter note come from project resolution. At resolution 480, quarter/eighth/sixteenth notes occupy 480/240/120 ticks. In 6/8, a bar spans `6 * resolution * 4 / 8` ticks; distinguish the notated denominator beat from a dotted-quarter pulse. Compute meter boundaries using the meter map, not a single constant bar length across the song.

Changing the tempo map keeps note tick positions but changes playback time. Moving notes keeps tempo but changes rhythmic placement. Determine which the user requests before acting. `set_tempo_map` and `set_time_signature_map` replace full maps: merge local requested changes with unaffected events, retaining a tick-zero tempo and bar-zero meter and avoiding duplicate positions.

`set_project_info.key` stores a key value; it does not transpose note pitches or imported audio. For requested transposition compute a uniform semitone delta, verify MIDI bounds, and preserve intervals. Accompaniment transposition is not exposed as a generic wave-part pitch field.

This fixture replaces a project-wide tempo/meter map for a user-requested constant 120 BPM, 4/4 song. Do not use it for a local change in an existing mapped song:

```json
{
  "tool": "openutau_preview_edit",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_MAP_PREVIEW",
    "label": "Inspect the requested constant tempo and meter",
    "operations": [
      {"type": "set_tempo_map", "tempos": [{"positionTicks": 0, "bpm": 120}]},
      {"type": "set_time_signature_map", "timeSignatures": [{"barPosition": 0, "numerator": 4, "denominator": 4}]}
    ]
  }
}
```

## Creating and editing a phrase

The following creates a new part on an existing authorized track with two quarter notes at resolution 480. Lyrics `a` are illustrative direct syllables, not universal English word input. The part begins at project tick 1920; its notes begin at part ticks 0 and 480. Replace every placeholder and derive durations from the actual project.

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_PHRASE_ID",
    "label": "Create the requested two-note phrase",
    "operations": [
      {"type": "add_part", "trackId": "READ_TRACK_ID", "clientRef": "phrase", "positionTicks": 1920, "durationTicks": 960, "name": "Phrase", "kind": "voice"},
      {"type": "add_notes", "partId": "phrase", "notes": [{"clientRef": "first", "positionTicks": 0, "durationTicks": 480, "tone": 60, "lyric": "a"}, {"clientRef": "second", "positionTicks": 480, "durationTicks": 480, "tone": 62, "lyric": "a"}]}
    ]
  }
}
```

Resolve returned `clientRefs` for later calls. The editor expands vocal parts to cover note ends; confirm actual extents after commit. Duration must be at least 10 ticks, and position plus duration must not overflow. Do not alter unrelated notes to fix a malformed imported phrase.

## Transaction boundaries and verification

Group a coherent requested change into one bounded batch. Split large work along musical boundaries, rereading current revision between batches. Partial completion across several committed batches is possible; report exactly what committed. `runId` groups provenance but does not provide cross-batch rollback.

Check preview diffs for unintended track/part changes as well as notes. After commit reread the affected entities and processing state. For relevant phonemizer changes wait for ready generations before dependent overrides. Do not invent a universal requirement to wait for a phonemizer response after mixer-only edits.

If a later batch fails, preserve completed work and use guarded recovery. Broad undo may undo the user's intervening actions. Persisting the project requires an authorized save operation, covered in [lifecycle](project-lifecycle.md).
