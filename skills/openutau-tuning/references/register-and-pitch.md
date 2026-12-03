# Register, pitch, vibrato, and expressions

**Documented fact — verified 2026-10-14.** Sources: [Getting Started](https://github.com/openutau/OpenUtau/wiki/Getting-Started), [Expressions](https://github.com/openutau/OpenUtau/wiki/Expressions-%28Flags%29), [editor API](../../../docs/ai/EDITOR_API_V1.md), and [edit planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs). Musical suggestions below are optional and require contextual evaluation.

## Register and comparison

Recorded sample F0, bank pitch mappings, usable synthesis range, phrase tessitura, and preferred character are separate facts. Do not derive an ideal range from one sample measurement. Keep original pitch and intervals by default. Uniform transposition requires the user's intended musical scope and consideration of accompaniment; moving selected phrases by octaves changes the arrangement and must be disclosed and authorized.

**Artistic suggestion:** Compare short low, middle, and high phrases already present in the melody. Judge intelligibility, excessive stretching, harshness, vowel stability, and consonant timing. Start with existing or neutral timbre controls, then change one meaningful dimension at a time. Match source/range, playback level, and renderer when possible. Do not claim a preferred variant without actual listening evidence.

## Pitch and vibrato examples

Read the [example convention](../../openutau-ai/references/mcp-workflow.md). The following is an artistic fixture for one sufficiently long note, not a bank preset. Check duration and preceding pitch before using any transition. `set_pitch` replaces that note's points, so preserve existing points when only a local change is requested.

```json
{
  "tool": "openutau_preview_edit",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_TUNING_PREVIEW_ID",
    "label": "Compare a gentle onset and late vibrato",
    "operations": [
      {"type": "set_pitch", "partId": "READ_PART_ID", "items": [{"noteId": "READ_NOTE_ID", "snapFirst": false, "points": [{"xMs": 0, "yCents": -20, "shape": "io"}, {"xMs": 80, "yCents": 0, "shape": "l"}]}]},
      {"type": "set_vibrato", "partId": "READ_PART_ID", "items": [{"noteId": "READ_NOTE_ID", "lengthPercent": 35, "periodMs": 180, "depthCents": 25, "fadeInPercent": 20, "fadeOutPercent": 20}]}
    ]
  }
}
```

Pitch points use increasing, unique `xMs`, with relative `yCents`; they do not transpose the note's `tone`. Vibrato length/fades are percentages, period is milliseconds, and depth is cents. At this baseline the implementation accepts period 5–500 ms and depth 5–200 cents; disable vibrato via length 0, not unsupported zero depth. These limits are not musical recommendations. Recheck implementation when versions change.

## Supported expressions

Discover the active track's expression abbreviation, type, minimum/maximum, default, and options. Consonant velocity controls preutterance stretching, volume controls loudness, Voice Color selects configured appends, and tone shift selects sample pitch mappings. Their labels do not establish identical behavior across engines. A formant control does not replace changing score pitch.

This fixture assumes `vel` is a supported numeric descriptor with 100 in range and index 0 is appropriate. Replace it with the actual discovered descriptor and target:

```json
{
  "tool": "openutau_preview_edit",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_EXPRESSION_ID",
    "label": "Inspect the requested consonant velocity",
    "operations": [{"type": "set_expressions", "partId": "READ_PART_ID", "items": [{"noteId": "READ_NOTE_ID", "abbr": "vel", "phonemeIndex": 0, "value": 100}]}]
  }
}
```

Use descriptor option indices for option expressions and the documented curve form for curves. `set_expressions` replaces the part's existing curve of the same abbreviation; retain all unaffected points. Note/phoneme values instead need the right owner/index. Recheck actual values and processing after commit. Unsupported expressions or renderer failures mean the requested effect has not been verified.
