# dsh-plugin-rail-fold

Hot-pluggable DeepSeek Harness (`dsh`) Web UI plugin that puts reasoning, tool calls, and assistant updates onto a minimal left-rail thread with whole-turn and interrupted-segment folding.

![dsh-plugin-rail-fold preview](docs/preview.png)

## Features

- **Whole-turn folding**: keeps live thinking and tools on a clean left rail while running, then auto-folds the entire round's reasoning and tool calls into `Thought for …` once settled (click to expand).
- **Mid-turn interrupt & steering**: immediately folds superseded replies and tool calls between human prompts into `Interrupted` / `Stopped`, while keeping the active tail live and giving it its own `Thought for …` toggle on completion.
- **Smart `Codemode` lifecycle**: unifies `run_code` / `cua_run_code` rows with a `</>` glyph, `Codemode` prefix, inline `×N calls` before the status mark, and hidden redundant `Script` sub-rows (preserved on errors or zero-subcall runs). Auto-expands while running, stays open during `Thinking`, and folds cleanly (after a `2s` settle grace) on the next tool call, assistant reply, or turn end.
- **Live thinking & quiet chronology**: streaming reasoning renders a pulsing node, 3-bar wave, and 3-line preview; intermediate updates use muted rail dots while only the final reply carries the DeepSeek whale mark.
- **Theme-safe & reversible**: adapts automatically to light/dark DeepSeek semantic tokens, and removing the plugin restores the stock DSH UI immediately.

## Install

```sh
dsh plugin --profile web add /path/to/dsh-plugin-rail-fold
```

Disable or remove from the Plugins page or via CLI:

```sh
dsh plugin --profile web remove dsh-plugin-rail-fold
```
