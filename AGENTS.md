# AGENTS.md

Guidance for coding agents working in this repository.

## What this repository is

A fork of [stakira/OpenUtau](https://github.com/stakira/OpenUtau) (`origin` = `zfzfg/OpenUTAU-AI`) that adds AI editor automation:

- An editor automation service inside OpenUtau (`OpenUtau.Core/Automation`, `OpenUtau/Automation`) that owns all music edits, so they show up in the editor and go through its undo history.
- A standard stdio MCP server and a native agent host, written in TypeScript (`tools/openutau-ai`). JSON contracts live in `contracts/automation/v1`.
- A native Avalonia assistant sidebar ("AI assistant / KI-Assistent"). Its UI strings use the `assistant.*` keys in `OpenUtau/Strings/`.
- Agent skills for working with OpenUtau through MCP (`skills/`).
- Design and API docs in `docs/ai/`. Start with `docs/ai/README.md` and `docs/ai/ARCHITECTURE.md`.

Everything else is upstream OpenUtau. Keep fork changes outside upstream code where possible, so merging from upstream stays cheap.

## Build and test

The solution file is `OpenUtau.slnx`. There is no `.sln` file.

```sh
dotnet build OpenUtau.slnx -c Debug

# C# tests (Microsoft.Testing.Platform). `dotnet test` fails on the .NET 10 SDK with a VSTest error.
dotnet run --project OpenUtau.Test/OpenUtau.Test.csproj       # what CI runs
OpenUtau.Test/bin/Debug/net10.0-windows/OpenUtau.Test.exe     # after a build; on Windows
OpenUtau.Test/bin/Debug/net10.0-windows/OpenUtau.Test.exe -class OpenUtau.Test.Core.Automation.AutomationSongTest

# AI host / MCP server (Node >= 24)
cd tools/openutau-ai
npm ci
npm run check:contracts
npm run typecheck
npm test
```

Baseline: all C# tests pass with 3 skipped, and all Node tests pass. Treat any new failure as a regression.

## Syncing with upstream

```sh
git remote add upstream https://github.com/stakira/OpenUtau.git   # once, if missing
git fetch upstream
git checkout -b sync-upstream
git merge upstream/master
```

Merge on a branch, build, and run both test suites before you fast-forward `main`. Files where conflicts are likely:

- `OpenUtau/Strings/Strings.axaml`, `Strings.de-DE.axaml`: keep both sides. The fork's `assistant.*` block and upstream's new keys are independent. Check afterwards that no `x:Key` appears twice.
- `OpenUtau.Core/OpenUtau.Core.csproj`: keep the resx setup described below.
- `*/Resources.Designer.cs`: take the version that still has every resource accessor (usually upstream's).

After the last upstream merge, upstream code in `RenderEngine` called `DocManager.Inst.PostOnUIThread` directly. That bypasses `DocManager.CommandSink`, which headless automation renders and their tests depend on, and it caused a NullReferenceException. Route UI notifications from render or worker code through `DocManager.Inst.ExecuteCmd(...)`. It posts to the UI thread itself and respects the sink. If the automation render tests (`AutomationSongTest`) fail after a merge, look for this pattern first.

## Resx Designer files: do not regenerate them

`OpenUtau.Core/{G2p/Data,Analysis/Crepe,Classic/Data,Vogen/Data}/*.Designer.cs` are committed and maintained by hand. Their resx entries are `ResXFileRef` binaries (zip and onnx files). The ResX generator in the C# Dev Kit VS Code extension drops these entries and rewrites the Designer file as an empty class whenever the `.resx` changes. Without the accessors (`Resources.g2p_arpabet`, `Resources.tiny`, ...) the build fails.

For that reason these resx items in `OpenUtau.Core.csproj` have no `<Generator>` metadata. Do not add it back.

- When you add a resource, add the matching accessor to the Designer file by hand.
- If `git status` shows a Designer file as modified and it lost many lines, do not commit it. Restore it with `git checkout -- <file>`.

## Conventions

- C# style: 4 spaces, K&R braces, match the surrounding upstream code.
- New UI strings go into `OpenUtau/Strings/Strings.axaml` (English, the source) and `Strings.de-DE.axaml`. Upstream maintains translations with `Misc/sync_strings.py`.
- Commit, push, or open PRs only when asked.
