# Live MCP workflow

**Documented fact — verified 2026-10-14.** This reference describes the OpenUTAU-AI fork at commit `3f4a54b428bad768d5cadc8351202b6f99e03fc2`. Sources: [editor API](../../../docs/ai/EDITOR_API_V1.md), [tool catalog](../../../contracts/automation/v1/tools.json), [edit schema](../../../contracts/automation/v1/edit.schema.json), and [editor implementation](../../../OpenUtau.Core/Automation/EditorAutomationService.cs). Rediscover live schemas and capabilities before execution. Upstream OpenUTAU does not thereby expose this MCP API.

## Bind the actual editor and scope

1. Call `openutau_list_instances`. If multiple instances are plausible, ask which one; never choose by newest PID. Pass the selected `instanceId` explicitly thereafter.
2. Read `openutau_get_project`, `openutau_get_selection`, and `openutau_get_capabilities`. Keep `projectSessionId`, `editRevision`, runtime entity IDs, and the user's intended scope. Provider authentication and native sidebar state are separate from external MCP connectivity.
3. Discover singers/phonemizers when relevant. A singer listing does not prove its language or compatibility. Capabilities describe supported expressions per active track; an empty list or absent renderer does not establish synthesis readiness. The native grant/access mode may be unavailable in this response: preserve the app's settings and obey its enforced results rather than inferring apply access.
4. Read affected notes and enough neighboring context for pronunciation/transitions. Note range filters are half-open and include intersecting notes. Follow `nextCursor`; keep all original filters unchanged except `cursor` and `limit`. Pages belong to one immutable snapshot, not necessarily the current revision. On `SNAPSHOT_EXPIRED`, discard the partial collection and restart the read.

IDs are identities, not names, indices, positions, or serialized USTX IDs. Reload invalidates the session and IDs. Resolve returned `clientRefs` after creation; within a batch, unique client references can occupy normal ID fields as supported by the contract.

## Units and bounded edits

| Field | Meaning |
|---|---|
| Note `positionTicks` / `durationTicks` | Part-relative start / duration |
| Part positions, tempo events, render ranges | Project-relative ticks |
| Meter `barPosition` | Zero-based project bar |
| Note `tone` | MIDI pitch, 0–127 |
| Pitch `xMs` / `yCents` | Milliseconds relative to note / cents relative to note pitch |
| Vibrato `periodMs` / `depthCents` | Period in milliseconds / depth in cents |
| Override `offsetTicks` / `preutterDeltaMs` / `overlapDeltaMs` | Tick offset / millisecond timing deltas |

Use the actual resolution; do not assume 480. At constant tempo, a tick span takes `ticks / resolution * 60000 / bpm` milliseconds. Split spans at tempo changes. Convert part-relative ranges to project ticks before rendering. Expression curves use part-relative tick coordinates.

Use `openutau_preview_edit` for a substantial musical change when its diff helps review. Preview validates the proposal without applying it; it does not prove successful phonemization or rendering. Commit with `openutau_apply_edit_batch`, supplying a fresh `operationId`, current `projectSessionId`, and `expectedEditRevision`. A batch is one undoable transaction, not a long-running session.

Respect live limits. At this baseline the editor reports 128 operations and 5,000 items per batch, 500 notes per page, and a 120-second snapshot TTL. Some wire limits are broader than implementation limits: note duration must be at least 10 ticks, mixer pan is -1 to 1, and text is limited by the editor as well as the schema. Do not rely on schema validation alone. Source: [edit planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs).

The following JSON blocks are validation fixtures shaped as `{tool, arguments}`. Pass only `arguments` to the named tool. All `READ_*` IDs, revisions, timing, and operation IDs are illustrative and must be replaced from fresh reads. They are not executable requests against the current project.

```json
{
  "tool": "openutau_preview_edit",
  "arguments": {
    "instanceId": "READ_INSTANCE_ID",
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_PREVIEW_ID",
    "label": "Inspect a requested note change",
    "operations": [{"type": "update_notes", "partId": "READ_PART_ID", "items": [{"noteId": "READ_NOTE_ID", "tone": 64}]}]
  }
}
```

For authorized note creation only: `add_notes` takes `notes`; `update_notes` takes `items`. This fixture assumes resolution 480, a quarter-note duration, and a user-requested E4 vowel.

```json
{
  "tool": "openutau_apply_edit_batch",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_ADD_ID",
    "label": "Add the requested vowel note",
    "operations": [{"type": "add_notes", "partId": "READ_PART_ID", "notes": [{"clientRef": "new-vowel", "positionTicks": 0, "durationTicks": 480, "tone": 64, "lyric": "a"}]}]
  }
}
```

Inspect the response: `committed` means applied; `awaiting_approval` means a proposal awaiting the native approval path. Do not claim a pending proposal is an edit or bypass it by changing access modes. Check actual state after commit.

## Phonemes and recovery

After relevant singer, phonemizer, lyric, note, tempo, or timing edits, call `openutau_wait_for_phonemes` for the resulting revision and part. Use a bounded wait of at most 30,000 ms; a timed-out wait can still return pending state. Read phonemes and diagnostics only after the required generation is ready. Get the exact generation and owning note/index from returned state.

Separate those edits from `set_phoneme_overrides` or `clear_phoneme_overrides`: both require the completed `phonemeGeneration`. Never invent an index or reuse an old generation after changing its basis. Timing deltas may be clamped by available sample/neighbour timing; reread the resulting values. Alias overrides need a real bank alias/mapping. Missing aliases do not justify globally replacing pronunciation symbols.

| Outcome | Next action |
|---|---|
| `REVISION_CONFLICT` or `PROJECT_CHANGED` | Reread, rebind when needed, and replan against current user work; no forced stale write |
| Uncertain write / `OPERATION_STATE_UNKNOWN` | Query `openutau_get_operation` with the original ID before considering a retry |
| Confirmed identical retry | Preserve the original ID and exact payload for idempotent recovery; do not change a payload under that ID |
| `PHONEME_GENERATION_CONFLICT` | Finish prerequisite edits, wait, reread phonemes, then rebuild the correction |
| `EDITOR_BUSY` | Let the current gesture finish; reread if state changed |
| `MISSING_SINGER`, `MISSING_ALIAS`, `PHONEMIZER_FAILED` | Diagnose singer selection, bank compatibility, or phonemizer processing separately |
| `UNSUPPORTED_CAPABILITY` | Inspect actual operations/renderer descriptors; report the unavailable effect |
| Access denial / pending approval | Respect the native grant and user decision; do not seek a filesystem bypass |

Do not blindly retry a write whose outcome remains unknown. Guarded `openutau_revert_operation` applies only to the compatible most recent owned transaction with the current session/revision. Intervening user edits invalidate that route. A failed revert does not authorize broad undo or restoring an older USTX.

## Preview, playback, and files

For an authorized comparison, select a short representative range and start `openutau_start_render` at an explicit revision. Poll `openutau_get_job` with bounded delays until terminal success, failure, or cancellation; do not busy-poll. At the task's wait budget, report the job ID and pending state rather than claiming success or automatically cancelling it. A cancellation request must be followed by confirmation of the actual terminal state. A successful job lookup (`ok: true`) can still describe a failed render: inspect `status`, `error.code/message`, and `job.errorCode/message`, not just the tool envelope. Source: [job manager](../../../OpenUtau/Automation/AutomationJobManager.cs), verified 2026-10-14.

```json
{
  "tool": "openutau_start_render",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 8,
    "operationId": "NEW_UNIQUE_RENDER_ID",
    "kind": "preview",
    "partId": "READ_PART_ID",
    "fromTicks": 1920,
    "toTicks": 3840
  }
}
```

This range is project-relative and illustrative. On `succeeded`, inspect artifact path, duration, source project/revision, and range. An empty artifact list or mismatched source is insufficient. Playback (`openutau_play_range`) is a separate user-visible action; project and preview playback share a coordinator. Neither playback nor an export is implied by a text response.

Register project/MIDI/audio inputs through `openutau_register_input_file`. Resolve saves/audio outputs through `openutau_resolve_output_target`, then pass their handles to the matching operation. At this baseline handles last 15 minutes and expire on project replacement. Use only released roots and explicit overwrite decisions; never bypass `FILE_ACCESS_DENIED` with shell copies. New/open project operations use native Save/Cancel lifecycle and invalidate old identity context. Do not discard unsaved work without authorization.

External MCP needs a running editor and its adapter, not the native sidebar or a provider CLI. A missing Codex/Claude provider adapter is a provider-session issue, not proof of MCP failure. Source: [fork overview](../../../docs/ai/README.md).
