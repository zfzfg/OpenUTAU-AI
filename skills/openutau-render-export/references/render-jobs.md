# Render jobs, audition, and deliverables

**Documented fact — verified 2026-10-14.** Sources: [lifecycle render implementation](../../../OpenUtau/Automation/AutomationLifecycleService.cs), [job manager](../../../OpenUtau/Automation/AutomationJobManager.cs), [tool catalog](../../../contracts/automation/v1/tools.json), and [render components](https://github.com/openutau/OpenUtau/wiki/Resamplers-and-Wavtools). Examples follow the [shared convention](../../openutau-ai/references/mcp-workflow.md).

## Choose output scope

| Mode | Purpose |
|---|---|
| `preview` | Short audition or pronunciation/tuning comparison |
| `stems` | Separate selected track outputs; inspect every returned artifact |
| `mixdown` | Combined output of the selected content |

`start_render` produces temporary artifacts without a user output handle. `export_audio` writes to an approved output target. An export's `kind` still chooses its content mode; do not infer persistence solely from the word preview.

`trackIds` omitted or empty means all tracks in this baseline. `partId` can narrow content. Range ticks are project-relative even for a selected part: a part at tick 1920 with a phrase at relative tick 480 starts that phrase at project tick 2400. Supply `toTicks > fromTicks`. For reproducible comparisons specify both endpoints and track IDs, and record part identity where relevant.

Inspect mute/solo and track settings before interpreting silence or excluded accompaniment. Do not change mixer state just to make a render pass unless that is within scope. A vocal-only export should explicitly select vocal tracks; a full mix should account for Wave accompaniment. Check actual artifact content because a declared selection alone does not prove the expected sound was included.

## Readiness and job transitions

Inspect nonempty vocal parts for an installed singer, completed phoneme generation, missing aliases, and a compatible renderer. A successful edit preview did not run the synthesis chain. Do not set an unknown renderer field or assume a model/vocoder is available because a phonemizer exists.

The baseline render job can report `queued`, `waiting_for_phonemes`, `running`, `cancelling`, `succeeded`, `failed`, or `cancelled`. It waits up to 30 seconds for required phonemes before failing. Session/revision changes before snapshot capture can fail the job; once a snapshot exists its audio represents that captured revision. Inspect `stale` and artifact provenance when the user edits during rendering.

Poll with bounded delays while preserving responsiveness, and stop at the task's wait budget with an honest pending report. Polling the job should not start another render. A successful job lookup can have `status: failed`; inspect typed error fields. If cancelling, call `cancel_job` once and then confirm status. Completion can race cancellation; report the actual outcome.

```json
{
  "tool": "openutau_get_job",
  "arguments": {"instanceId": "READ_INSTANCE_ID", "jobId": "READ_RENDER_JOB_ID"}
}
```

```json
{
  "tool": "openutau_cancel_job",
  "arguments": {"instanceId": "READ_INSTANCE_ID", "jobId": "READ_RENDER_JOB_ID"}
}
```

## Export destinations and stems

Resolve purpose `audio`, then pass the output handle to `export_audio`. Both calls must reflect the user's overwrite decision. Use a new operation ID for a distinct export and current revision. Output handles can expire or become invalid after project replacement; do not reuse one across projects.

```json
{
  "tool": "openutau_resolve_output_target",
  "arguments": {"path": "C:\\ApprovedWorkspace\\vocals.wav", "purpose": "audio", "overwrite": false}
}
```

```json
{
  "tool": "openutau_export_audio",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 8,
    "operationId": "NEW_UNIQUE_EXPORT_ID",
    "outputHandle": "READ_RESOLVED_AUDIO_HANDLE",
    "overwrite": false,
    "kind": "mixdown",
    "trackIds": ["READ_VOCAL_TRACK_ID"],
    "fromTicks": 1920,
    "toTicks": 3840
  }
}
```

For stems the inspected implementation derives files from the base path using `-track-N.wav`, where N is the one-based project track number, not the selected-list index. Inspect actual returned paths; do not promise names derived from singer/track labels. Each derived target is subject to file-access/overwrite checks. A failed multi-file export can leave already written user outputs; inspect and report partial files rather than assuming all-or-nothing cleanup. Never delete them automatically to hide failure.

## Verify and deliver

Confirm terminal success plus nonempty artifacts, expected source session/revision, expected range/tracks, duration, format, and output path. An unexpected or stale artifact is not evidence of the latest requested result. Where permitted, inspect the actual file's existence, WAV header, duration, channels/sample rate, and nonzero signal if relevant. Do not invent a tool for changing export codec/sample rate: the exposed contracts do not provide those options.

Schema-shaped examples and fixture WAVs do not prove real-bank quality. Intelligibility, balance, clipping, harshness, and musical preference need listening or a stated measurement. Describe what was actually checked.

For an authorized audition of a verified artifact:

```json
{
  "tool": "openutau_play_range",
  "arguments": {"projectSessionId": "READ_PROJECT_SESSION", "artifactId": "READ_VERIFIED_ARTIFACT_ID"}
}
```

Artifact playback shares the project playback coordinator; starting one stops the other. Temporary previews are bounded and can expire; exports are retained. Deliver the verified local path and concise scope/provenance information. Exporting does not publish or upload the audio.
