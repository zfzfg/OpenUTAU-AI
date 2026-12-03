# Phrase tuning and performance workflow

**Documented fact — verified 2026-10-14.** Units, update/replacement semantics, and supported operations come from [editor API](../../../docs/ai/EDITOR_API_V1.md), [planner](../../../OpenUtau.Core/Automation/AutomationEditPlanner.cs), and the active renderer's descriptors. Read [register and pitch](register-and-pitch.md) for detailed pitch/vibrato examples. The listening choices in this reference are **artistic suggestions**, not documented optimum presets.

## Establish a useful baseline

Identify the intended style and faithful-cover versus arrangement scope. Read the existing score, manual pitch, vibrato, curves, and phoneme timing before changing anything. Record source revision, renderer, phrase boundaries, and accompaniment context for comparison. A technically difficult low/high phrase does not automatically justify transposition.

Choose representative short phrases: a sustained vowel, a consonant-rich passage, a leap, and a soft/loud or low/high transition where present. Avoid tuning only an isolated vowel and extrapolating to the whole song. Correct wrong bank/phonemizer or missing-alias problems before using performance controls to conceal them.

## Separate control layers

| Layer | What it changes | Typical unintended consequence |
|---|---|---|
| Note `tone` and score timing | Melody and rhythm | Changes arrangement or accompaniment alignment |
| Note `tuningCents` | Note-level tuning offset | Alters intended tuning; not a formant control |
| Manual pitch points / pitch-deviation curves | Expressive pitch path | Can interact with other existing pitch data |
| Vibrato | Periodic pitch variation over part of a note | Short-note wobble or uniform mechanical phrasing |
| Velocity/phoneme timing | Articulation timing | Stretches consonants without fixing incorrect symbols |
| Volume/dynamics | Loudness contour | Can conceal balance/clipping problems rather than fix the source |
| Color, tone shift, formant/breath/tension controls | Source selection or vocal character, engine-dependent | Can change bank identity or be unsupported |

Do not apply both a note transposition and a pitch-deviation offset for the same intended semitone change unless deliberately combining them. Discover how the active renderer handles pitch and model-generated expression. A score edit, manual bend, and a neural pitch model are not interchangeable layers.

## Tune in contextual passes

**Artistic suggestion:** Begin with intelligibility and stable vowel placement, then shape pitch transitions, then sustained-note vibrato and phrase dynamics. Work in a coherent phrase scope and review neighboring boundaries. Preserve existing good edits rather than resetting everything to neutral.

For transitions consider interval, previous note/rest, onset type, and phrase intent. A scoop that supports one accented entry can weaken a fast passage; a sharp leap may be intentional. Pitch-point `snapFirst` is a deliberate behavior choice; do not toggle it on every note to force a visual pattern. Use increasing unique time coordinates and retain unaffected points.

For vibrato consider whether the note has a meaningful stable region after its onset. Use different lengths/depths only when they serve phrasing. Read back actual fade/length values because native bounds/coupled fades can alter requested values. Avoid interpreting legal numeric extrema as useful musical targets.

## Expression curves and preservation

`set_expressions` with a Curve replaces that abbreviation's part curve, even if the new points cover only a short range. Merge requested local changes with existing points outside the scope. Boundary values can affect interpolation into surrounding phrases; preserve or intentionally set them. Use part-relative ticks and strictly ordered unique positions for ordinary curves. Masked curves have their own snapped-grid behavior; inspect returned `appliedPartCurves` rather than claiming exact requested coordinates survived.

This fixture assumes the part had no prior `dyn` curve, a supported descriptor with -10…0 in range, resolution 480, and an authorized two-beat phrase. It is an illustrative slight contour, not a standard preset. If a curve exists, include its unaffected points instead.

```json
{
  "tool": "openutau_preview_edit",
  "arguments": {
    "projectSessionId": "READ_PROJECT_SESSION",
    "expectedEditRevision": 7,
    "operationId": "NEW_UNIQUE_DYNAMICS_PREVIEW",
    "label": "Inspect the requested short dynamics contour",
    "operations": [{"type": "set_expressions", "partId": "READ_PART_ID", "items": [{"abbr": "dyn", "points": [{"positionTicks": 0, "value": -10}, {"positionTicks": 480, "value": 0}, {"positionTicks": 960, "value": -10}]}]}]
  }
}
```

For Options descriptors use a valid discovered option index. For Numerical descriptors use note/phoneme ownership and a supported range. Custom engine expressions must already exist in the project/renderer; a new abbreviation in an edit does not register it. Use [engine compatibility](../../openutau-voicebanks/references/engines-and-renderers.md) when a requested control is unavailable.

## Compare and report

Use [render/export](../../openutau-render-export/SKILL.md) for an authorized matched-range audition. Compare at similar playback levels and with the intended accompaniment. Judge words, rhythm, consonant timing, harshness, vowel stretching, pitch stability, transitions, and phrase direction. Do not favor a louder result merely because it sounds more immediate.

Keep the source revisions separate for before/after artifacts. If the user edits between versions, the difference may include their changes; do not attribute everything to your tuning. A user's preferred timbre can differ from the agent's artistic suggestion. Preserve the original result until the requested comparison decision is made through supported history/artifacts, without restoring old project files over live work.

Report exact scope and changed control layers, technical checks, heard evidence if any, and remaining issues. A validated edit or WAV job does not establish tasteful phrasing without listening.
