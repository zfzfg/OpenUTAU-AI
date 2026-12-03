# Diagnostic playbook

**Documented fact — verified 2026-10-14.** Sources: [errors](../../../contracts/automation/v1/errors.json), [MCP contracts](../../../docs/ai/MCP_TOOLS_V1.md), [lifecycle](../../../OpenUtau/Automation/AutomationLifecycleService.cs), [job manager](../../../OpenUtau/Automation/AutomationJobManager.cs), [provider setup](../../../docs/ai/PROVIDERS.md), and [upstream FAQ](https://github.com/openutau/OpenUtau/wiki/FAQ). Use runtime responses rather than assuming a cause from the user's wording.

## Locate the failing layer

| Symptom / evidence | Inspect first | Appropriate next step |
|---|---|---|
| Tools listed but editor inaccessible | `list_instances`, readiness, API/error code | Verify the app is running and automation enabled; resolve ambiguity explicitly |
| MCP works but native assistant does not | Native provider/adapter configuration | Diagnose that provider separately; do not alter working MCP settings |
| Track exists but has no vocal content | Project part summaries and selected scope | Report absent content or wrong scope; do not invent a song to test it |
| No singer / renderer null | Track and capabilities | Identify installed bank and required native configuration |
| Notes show missing aliases | Ready phonemes and part diagnostics | Match bank language/alias format/phonemizer, then inspect local pronunciation |
| Lyrics appear right but consonants sound late | Phoneme timing and transitions | Compare local timing, velocity, and note spacing; avoid moving the whole phrase prematurely |
| Valid render sounds silent | Verified artifact, selected tracks/range, mixer, playback device | Separate generated silence from playback failure |
| Requested color absent | `clr`/other descriptor options and bank metadata | Report missing mapping/append; do not guess an option index |
| Expression rejected | Descriptor, type, bounds, active renderer | Use only supported controls or report the unavailable effect |
| Audio job stalled/failed | Job status and typed error | Diagnose waiting phonemes versus running renderer; do not duplicate the job |

## Silence and pronunciation

Read the project range before rendering: no parts, out-of-range notes, muted content, or an unintended track selection can explain an empty result. Check wave accompaniment separately from vocals. If a valid nonzero artifact plays externally but not through the app, inspect the native audio device/playback path; changing lyrics is unlikely to address that evidence.

For pronunciation inspect intended text, selected bank format, phonemizer input alphabet, raw/current/mapped aliases, ownership, and timing. A Japanese display name is not proof of Japanese recordings; a dictionary success is not proof the bank contains every requested unit. Local hints can fix text pronunciation; local alias overrides need existing compatible samples and current generations. Persistent overrides from another bank can interfere with a singer change: inspect them before clearing anything.

`clear_phoneme_overrides` clears all overrides on the listed notes in this baseline. Do not use it as a global reset for one problematic consonant without reviewing the other affected settings. If an operation lacks a granular clear field, report that boundary and use an authorized note-scoped reset only when appropriate.

```json
{
  "tool": "openutau_get_diagnostics",
  "arguments": {"instanceId": "READ_INSTANCE_ID", "partId": "READ_PART_ID", "limit": 100}
}
```

Follow pagination and inspect completed processing state. An empty diagnostic page while phonemization is pending is not a clean bill of health. A result can be technically ready yet audibly poor; report listening evidence separately.

## State and write failures

| Code | Recovery boundary |
|---|---|
| `REVISION_CONFLICT` | Acquire a current snapshot and replan; preserve intervening edits |
| `PROJECT_CHANGED` | Explicitly bind the new project, then reacquire IDs and handles |
| `ENTITY_NOT_FOUND` | Reread the relevant entities; do not substitute an array index |
| `SNAPSHOT_EXPIRED` | Restart the entire filtered read |
| `EDITOR_BUSY` | Let the active gesture finish; reread before retrying |
| `PHONEME_GENERATION_CONFLICT` | Separate prerequisite edits and wait for the current exact generation |
| `IDEMPOTENCY_CONFLICT` | Investigate reused ID/payload; never disguise an uncertain original write with a new ID |
| `OPERATION_STATE_UNKNOWN` | Query operation state; if outcome stays unknown, report uncertainty and stop blind retries |
| `INVALID_ARGUMENT` / `LIMIT_EXCEEDED` | Compare schema plus runtime bounds; reduce scope or correct units |
| `UNAUTHORIZED` | Respect revoked/expired grant and native reconnection path; do not expose credentials |

```json
{
  "tool": "openutau_get_operation",
  "arguments": {"instanceId": "READ_INSTANCE_ID", "operationId": "READ_ORIGINAL_UNCERTAIN_OPERATION_ID"}
}
```

The operation journal is bounded and not replayed after app restart. An unavailable entry is not proof the operation never committed. Reread affected state and disclose remaining uncertainty before another action.

## Files and render failures

For `FILE_ACCESS_DENIED`, verify an absolute path, correct handle purpose, released root, and explicit overwrite decision. File fingerprints, reparse paths, expiry, and project replacement can invalidate a handle. Re-register only the intended unchanged file in an authorized root; do not broaden grants or copy through a shell to bypass denial.

For `MISSING_SINGER`, `MISSING_ALIAS`, or `PHONEMIZER_FAILED`, investigate those causes before engine changes. For `RENDER_FAILED`, inspect actual renderer requirements, executable/model/vocoder availability, and platform compatibility. Native setup may be required, but installation is a separate user scope. A `get_job` response with `ok: true` describes a successful lookup, not necessarily a successful render.

If some stem files were written before failure, report partial output accurately. If the user changed the project during rendering, inspect source revision and `stale` rather than delivering an older comparison as current. For bounded polling/cancellation and artifact verification read [render jobs](../../openutau-render-export/references/render-jobs.md).

## Evidence report

Give the observed error/symptom, relevant project scope (without secrets), failing layer, smallest correction, and verification status. Link to the relevant local artifact when available. For unresolved audio quality, state that listening has not established it. Do not turn a fixture test, successful proposal, or absent diagnostic into a claim of a completed musical result.
