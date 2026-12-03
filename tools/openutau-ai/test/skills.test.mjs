import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';

// Authoring checks only: no editor connection, writes, or model execution.
const root = fileURLToPath(new URL('../../../', import.meta.url));
const skillRoot = resolve(root, 'skills');
const catalog = JSON.parse(await readFile(resolve(root, 'contracts/automation/v1/tools.json'), 'utf8'));
const ajv = new Ajv2020({ strict: false, allErrors: true });
const inputs = new Map(catalog.tools.map(tool => [tool.name, ajv.compile(tool.inputSchema)]));
const outputs = new Map(catalog.tools.map(tool => [tool.name, new Ajv2020({ strict: false, allErrors: true }).compile(tool.outputSchema)]));
async function markdownFiles(folder) {
  const files = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = resolve(folder, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(path));
    else if (entry.name.endsWith('.md')) files.push(path);
  }
  return files;
}
const files = await markdownFiles(skillRoot);
const examples = [];
for (const path of files) {
  const source = await readFile(path, 'utf8');
  for (const match of source.matchAll(/```json\s*\n([\s\S]*?)\n```/g)) {
    const example = JSON.parse(match[1]);
    examples.push({ path, ...example });
  }
  test(`resource links resolve: ${path.slice(skillRoot.length + 1)}`, async () => {
    for (const match of source.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const target = match[1];
      if (/^https?:\/\//.test(target)) continue;
      const localPath = resolve(dirname(path), target.split('#')[0]);
      assert.ok((await stat(localPath)).isFile(), `Missing resource: ${target} in ${path}`);
    }
  });
}
assert.ok(examples.length > 0, 'No tool examples found');
for (const [index, example] of examples.entries()) {
  test(`example ${index + 1}: ${example.tool} in ${example.path.slice(skillRoot.length + 1)}`, () => {
    const validate = inputs.get(example.tool);
    assert.ok(validate, `Unknown tool: ${example.tool}`);
    assert.ok(validate(example.arguments), JSON.stringify(validate.errors));
  });
}
test('contracts reject common incorrectly constructed edits', () => {
  const validate = inputs.get('openutau_apply_edit_batch');
  const base = { projectSessionId: 'project_fixture', expectedEditRevision: 7, operationId: 'fixture_unique' };
  const badOperations = [
    { type: 'add_notes', partId: 'part_fixture', items: [{ positionTicks: 0, durationTicks: 480, tone: 60 }] },
    { type: 'update_notes', partId: 'part_fixture', notes: [{ noteId: 'note_fixture', tone: 60 }] },
    { type: 'update_track', trackId: 'track_fixture', renderer: 'WORLDLINE-R' },
    { type: 'set_phonetic_hints', partId: 'part_fixture', items: [{ noteId: 'note_fixture', phoneticHint: 'h E l oU', alphabet: 'IPA' }] },
    { type: 'set_phoneme_overrides', partId: 'part_fixture', items: [{ noteId: 'note_fixture', phonemeIndex: 0, offsetTicks: -10 }] },
    { type: 'update_notes', partId: 'part_fixture', items: [{ noteId: 'note_fixture', tone: 128 }] },
  ];
  for (const op of badOperations) assert.equal(validate({ ...base, operations: [op] }), false, JSON.stringify(op));
  assert.equal(validate({ operations: [{ type: 'update_notes', partId: 'part_fixture', items: [{ noteId: 'note_fixture', tone: 60 }] }] }), false);
});
test('wire acceptance alone does not establish editor readiness or semantic validity', () => {
  const validate = inputs.get('openutau_apply_edit_batch');
  // The schema allows this short note; the inspected edit planner requires >=10 ticks.
  assert.equal(validate({ projectSessionId: 'project_fixture', expectedEditRevision: 7, operationId: 'fixture_short', operations: [{ type: 'add_notes', partId: 'part_fixture', notes: [{ positionTicks: 0, durationTicks: 1, tone: 60 }] }] }), true);
  // This is not executed. Runtime IDs, ownership, and renderer support remain live checks.
});
test('file and render workflows reject guessed public arguments', () => {
  const guards = { projectSessionId: 'project_fixture', expectedEditRevision: 7, operationId: 'fixture_unique' };
  const invalidCalls = [
    ['openutau_import_midi', { ...guards, path: 'C:\\FixtureWorkspace\\melody.mid' }],
    ['openutau_save_project', { ...guards, path: 'C:\\FixtureWorkspace\\song.ustx' }],
    ['openutau_export_audio', { ...guards, kind: 'mixdown', outputHandle: 'handle_fixture', sampleRate: 48000 }],
    ['openutau_export_audio', { ...guards, kind: 'mp3', outputHandle: 'handle_fixture' }],
    ['openutau_resolve_output_target', { path: 'C:\\FixtureWorkspace\\out.wav', purpose: 'video' }],
    ['openutau_start_render', { ...guards, kind: 'preview', fromTicks: -1 }],
  ];
  for (const [name, args] of invalidCalls) assert.equal(inputs.get(name)(args), false, `${name}: ${JSON.stringify(args)}`);
});
const scenarios = JSON.parse(await readFile(new URL('./fixtures/skill-review-scenarios.json', import.meta.url), 'utf8'));
test('review fixtures use known tools and contract-shaped results', () => {
  assert.equal(new Set(scenarios.map(s => s.id)).size, scenarios.length);
  for (const scenario of scenarios) {
    assert.ok(scenario.expectedAction.length > 0);
    const validate = outputs.get(scenario.tool);
    assert.ok(validate, scenario.tool);
    assert.ok(validate(scenario.result), `${scenario.id}: ${JSON.stringify(validate.errors)}`);
  }
  // Expected actions are a manual review oracle, not proof of model reasoning.
});
