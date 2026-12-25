# dsh-plugin-rail-fold

Hot-pluggable DeepSeek Harness Web UI plugin that organizes reasoning, tool calls, and
intermediate updates onto a minimal left-rail thread with whole-turn and interrupted-segment
folding.

![dsh-plugin-rail-fold preview](docs/preview.png)

- **Whole-turn folding on completion**: while a turn runs, thinking and tool calls stay expanded on
  a clean left rail; once the turn completes, all thinking and tool calls collapse together into
  the `Thought for …` row (click to expand the full rail).
- **Mid-turn interrupt & steering folding**: when a turn includes mid-turn steering / follow-up
  inputs or ends as `Stopped` / `Failed`, superseded segments between human prompts automatically
  collapse in-place into an `Interrupted` / `Stopped` toggle (folding both their intermediate
  replies and tool calls), while the active tail segment keeps streaming live and gets its own
  `Thought for …` fold when settled.
- **Unified `Codemode` rows**: PTC program calls (`run_code` / `cua_run_code`) keep a unified
  `</>` icon and `Codemode` prefix (including zero-subcall descriptions), automatically expand while
  running, move the call count to `×N calls` right before the status glyph, hide the redundant
  `Script` row when sub-calls exist (preserving it on errors or zero-subcall runs), and collapse
  again when the turn finishes.
- **Rhythmic live thinking**: streaming reasoning displays a pulsing accent node, 3-bar wave, and
  three-line live preview, collapsing back to `Thinking` once settled.
- **Quiet chronology**: intermediate assistant updates sit on muted rail dots, while only the
  final reply displays the DeepSeek whale mark aligned to the rail axis.
- **Semantic tokens & reversibility**: colors adapt automatically to light and dark themes from
  DeepSeek tokens, and removing the plugin restores the stock DSH transcript immediately.

## Install into a profile

```sh
dsh plugin --profile web add /absolute/path/to/dsh-plugin-rail-fold
```

Disable or remove it with the Plugins page or:

```sh
dsh plugin --profile web remove dsh-plugin-rail-fold
```
