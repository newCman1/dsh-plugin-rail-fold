(function () {
  window.__ModuleLoader__.load({
    id: 'dsh-plugin-rail-fold',
    factory: function (require) {
      var module = { exports: {} }
      var exports = module.exports
      Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

      var React = require('react')

      var SPARK_PATH = 'M8 1.4 9.7 6.3 14.6 8 9.7 9.7 8 14.6 6.3 9.7 1.4 8 6.3 6.3Z'
      var WHALE_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'

      function maskUrl(viewBox, path) {
        return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
          "<svg xmlns='http://www.w3.org/2000/svg' viewBox='" + viewBox + "'><path fill='#000' d='" + path + "'/></svg>"
        ) + '")'
      }

      var SPARK_MASK = maskUrl('0 0 16 16', SPARK_PATH)
      var WHALE_MASK = maskUrl('0 0 23.16 17.04', WHALE_PATH)
      var CODE_MASK = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='#000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M5 4.5 1.8 8 5 11.5M11 4.5 14.2 8 11 11.5M9.2 3.2 6.8 12.8'/></svg>"
      ) + '")'

      var THINK_PREVIEW_CLASS = 'dsh-rail-fold-think-preview'
      var THINK_PREVIEW_LINES = 3
      var CODEMODE_SETTLE_GRACE_MS = 2000
      var PROGRAM_LABELS = {
        '工具调用': 'Tool Call',
        '读取文件': 'Read File',
        '查找文本': 'Find Text',
        '编辑文件': 'Edit File',
        '运行命令': 'Bash',
        '联网': 'Web',
        '子智能体': 'Subagent',
        '计划': 'Plan',
        '提问': 'Ask Question',
        '管理任务': 'Manage Tasks',
        '读取会话': 'Read Session',
        '操作电脑': 'Computer Use',
        '操作浏览器': 'Browser Use',
        '消息': 'Message',
        '加载技能': 'Load Skill',
        '交付文件': 'Present File',
        '管理插件': 'Manage Plugin',
        '上下文注入': 'Context Injection',
        '搜索网页': 'Web Search',
        '读取网页': 'Web Fetch',
        '生成图片': 'Generate Image',
        'Tool call': 'Tool Call',
        'Read file': 'Read File',
        'Find text': 'Find Text',
        'Edit file': 'Edit File',
        'Run command': 'Bash',
        'Run Command': 'Bash',
        'Ask question': 'Ask Question',
        'Manage tasks': 'Manage Tasks',
        'Read session': 'Read Session',
        'Computer use': 'Computer Use',
        'Browser use': 'Browser Use',
        'Load skill': 'Load Skill',
        'Present file': 'Present File',
        'Manage plugin': 'Manage Plugin',
        'Context injection': 'Context Injection',
      }
      var PROGRAM_DETAILS = { '失败': 'Failed', '已停止': 'Stopped' }

      var CSS = [
        '[data-rail-fold-root] {',
        '  --pi-accent: var(--dsw-alias-state-business-primary);',
        '  --pi-accent-soft: color-mix(in srgb, var(--pi-accent) 68%, var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary)));',
        '  --pi-green: var(--dsw-alias-state-success-primary);',
        '  --pi-green-soft: color-mix(in srgb, var(--pi-green) 78%, var(--dsw-alias-label-tertiary));',
        '  --pi-yellow: var(--dsw-alias-state-warn-label);',
        '  --pi-red: var(--dsw-alias-state-error-primary);',
        '  --pi-muted: var(--dsw-alias-label-tertiary);',
        '  --pi-text-soft: var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary));',
        '  --pi-text: var(--dsw-alias-label-primary);',
        '  --pi-bg: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1));',
        '  --pi-panel: var(--dsw-alias-bg-layer-1);',
        '  --pi-panel-2: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-1));',
        '  --pi-code: var(--dsw-alias-markdown-code-block);',
        '  --pi-border: var(--dsw-alias-border-l3);',
        '  --pi-diff-add: var(--dsw-alias-state-success-primary);',
        '  --pi-diff-del: var(--dsw-alias-state-error-primary);',
        '  --pi-rail: var(--dsw-alias-border-l2);',
        '  --pi-rail-node: var(--dsw-alias-border-l3);',
        '  --pi-spark-mask: ' + SPARK_MASK + ';',
        '  --pi-whale-mask: ' + WHALE_MASK + ';',
        '  --pi-code-mask: ' + CODE_MASK + ';',
        '}',
        '[data-rail-fold-hidden] { display: none !important; }',
        '[data-rail-fold-group-collapsed] { display: none !important; }',
        /* Live or reader-opened groups stay flat: no inner group header, body always shown.
           Completed turns are hidden by the native Turn-process fold and show one summary row. */
        '[data-rail-fold-root] [data-chat-group-key]:not([hidden]) [data-process-activity] {',
        '  display: none !important;',
        '}',
        '[data-rail-fold-root] [data-chat-group-key]:not([hidden]) [data-step-process-body] {',
        '  display: block !important;',
        '  content-visibility: visible !important;',
        '  height: auto !important;',
        '  max-height: none !important;',
        '  overflow: visible !important;',
        '  opacity: 1 !important;',
        '  transition: none !important;',
        '}',
        /* Human-segment & master Turn fold headers: shared minimal left-rail pill + dot + chevron. */
        '[data-rail-fold-root] .dsh-rail-fold-seg-row {',
        '  display: block;',
        '  width: 100%;',
        '  box-sizing: border-box;',
        '  margin: 2px 0;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle] {',
        '  position: relative !important;',
        '  display: flex !important;',
        '  align-items: center !important;',
        '  width: 100% !important;',
        '  min-width: 0 !important;',
        '  box-sizing: border-box !important;',
        '  min-height: calc(30px + var(--dsh-content-font-delta, 0px)) !important;',
        '  height: auto !important;',
        '  padding: 4px 8px 4px 30px !important;',
        '  border: none !important;',
        '  border-radius: 7px !important;',
        '  background: none !important;',
        '  color: var(--pi-text-soft) !important;',
        '  font: inherit !important;',
        '  font-size: var(--dsh-content-font-size, 14px) !important;',
        '  cursor: pointer !important;',
        '  text-align: left !important;',
        '  transition: background-color 120ms ease, color 120ms ease !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle]:hover {',
        '  background: color-mix(in srgb, var(--pi-text) 3.5%, transparent) !important;',
        '  color: var(--pi-text) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle][data-rail-fold-seg-open] {',
        '  background: color-mix(in srgb, var(--pi-accent) 3.5%, transparent) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: 4px;',
        '  top: 50%;',
        '  width: 8px;',
        '  height: 8px;',
        '  margin-top: -4px;',
        '  box-sizing: border-box;',
        '  border: 1.5px solid var(--pi-accent-soft);',
        '  border-radius: 50%;',
        '  background: var(--pi-bg);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle][data-rail-fold-turn-status="ok"]::before {',
        '  border-color: color-mix(in srgb, var(--pi-green-soft) 55%, var(--pi-rail-node));',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle][data-rail-fold-turn-status="error"]::before {',
        '  border-color: var(--pi-red);',
        '  background: var(--pi-red);',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle][data-rail-fold-turn-status="stopped"]::before {',
        '  border-color: var(--pi-yellow);',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle] > [data-rail-fold-seg-title] {',
        '  flex: none;',
        '  font-weight: 600;',
        '  color: inherit;',
        '  white-space: nowrap;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle]::after {',
        '  content: "";',
        '  flex: none;',
        '  width: 6px;',
        '  height: 6px;',
        '  margin-left: 8px;',
        '  border-right: 1.5px solid currentColor;',
        '  border-bottom: 1.5px solid currentColor;',
        '  transform: translateY(-2px) rotate(45deg);',
        '  transition: transform 100ms ease;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-seg-toggle][data-rail-fold-seg-open]::after {',
        '  transform: translateY(1px) rotate(-135deg);',
        '}',
        /* English summary text for the folded Turn row. */
        '[data-rail-fold-turn-label] { font-size: 0 !important; }',
        '[data-rail-fold-turn-label]::after {',
        '  content: attr(data-rail-fold-turn-label);',
        '  font-size: var(--dsh-content-font-size, 14px);',
        '  font-weight: 600;',
        '  line-height: inherit;',
        '  color: inherit;',
        '}',
        /* Chevron for completed turns managed by the plugin. */
        '[data-rail-fold-root] button[data-turn-process][data-rail-fold-turn-managed] > svg {',
        '  display: none !important;',
        '}',
        '[data-rail-fold-turn-managed]::after {',
        '  content: "";',
        '  flex: none;',
        '  width: 6px;',
        '  height: 6px;',
        '  margin-left: 8px;',
        '  border-right: 1.5px solid currentColor;',
        '  border-bottom: 1.5px solid currentColor;',
        '  transform: translateY(-2px) rotate(45deg);',
        '  transition: transform 100ms ease;',
        '}',
        '[data-rail-fold-turn-managed][data-rail-fold-turn-open]::after {',
        '  transform: translateY(1px) rotate(-135deg);',
        '}',
        '@media (prefers-reduced-motion: reduce) {',
        '  [data-rail-fold-turn-managed]::after,',
        '  [data-rail-fold-seg-toggle]::after { transition: none; }',
        '}',
        '/* Process Rail: one continuous rail inside each process group. */',
        '[data-rail-fold-root] [data-step-process-content] {',
        '  position: relative;',
        '  padding-left: 30px;',
        '}',
        '[data-rail-fold-root] [data-step-process-content]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: 7.25px;',
        '  top: 12px;',
        '  bottom: 12px;',
        '  width: 1.5px;',
        '  border-radius: 1px;',
        '  background: var(--pi-rail);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key] {',
        '  position: relative;',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: -25.5px;',
        '  top: 8.5px;',
        '  width: 7px;',
        '  height: 7px;',
        '  box-sizing: border-box;',
        '  border: 1.5px solid var(--pi-rail-node);',
        '  border-radius: 50%;',
        '  background: var(--pi-bg);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-variant="think"])::before {',
        '  border-color: color-mix(in srgb, var(--pi-accent) 52%, var(--pi-rail-node));',
        '  background: var(--pi-bg);',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-variant="think"][data-state="running"]) {',
        '  border-radius: 8px;',
        '  background: linear-gradient(90deg, color-mix(in srgb, var(--pi-accent) 7%, transparent) 0%, color-mix(in srgb, var(--pi-accent) 2%, transparent) 65%, transparent 100%);',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-variant="think"][data-state="running"])::before {',
        '  border-color: var(--pi-accent);',
        '  background: var(--pi-accent);',
        '  animation: dsh-rail-fold-halo 1.8s ease-out infinite;',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-inspect-scope][data-state="ok"], [data-program-call][data-state="ok"])::before {',
        '  border-color: color-mix(in srgb, var(--pi-green-soft) 52%, var(--pi-rail-node));',
        '  background: var(--pi-bg);',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-inspect-scope][data-state="error"], [data-program-call][data-state="error"])::before {',
        '  border-color: var(--pi-red);',
        '  background: var(--pi-red);',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-inspect-scope][data-state="running"], [data-inspect-scope][data-state="preparing"], [data-program-call][data-state="running"], [data-program-call][data-state="preparing"]) {',
        '  border-radius: 8px;',
        '  background: linear-gradient(90deg, color-mix(in srgb, var(--pi-accent) 7%, transparent) 0%, transparent 100%);',
        '}',
        '[data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]:has([data-inspect-scope][data-state="running"], [data-inspect-scope][data-state="preparing"], [data-program-call][data-state="running"], [data-program-call][data-state="preparing"])::before {',
        '  border-color: var(--pi-accent);',
        '  background: var(--pi-accent);',
        '  animation: dsh-rail-fold-halo 1.8s ease-out infinite;',
        '}',
        /* Quiet rows: no per-tool cards or per-type colors. */
        '[data-rail-fold-root] [data-step-process-content] [data-disclosure-row] {',
        '  min-height: calc(24px + var(--dsh-content-font-delta, 0px)) !important;',
        '  height: auto !important;',
        '  padding: 1px 6px !important;',
        '  margin-left: -6px;',
        '  border-radius: 6px;',
        '  box-sizing: border-box;',
        '  color: var(--pi-muted);',
        '  transition: background-color 120ms ease, color 120ms ease;',
        '}',
        '[data-rail-fold-root] [data-step-process-content] [data-disclosure-row]:hover {',
        '  background: color-mix(in srgb, var(--pi-text) 3.5%, transparent);',
        '  color: var(--pi-text-soft);',
        '}',
        '[data-rail-fold-root] [data-rail-fold-tool-row] > span:first-child,',
        '[data-rail-fold-root] [data-rail-fold-tool-row] > button:first-child {',
        '  color: var(--pi-muted) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-tool-title] {',
        '  color: var(--pi-text-soft) !important;',
        '  font-weight: 500 !important;',
        '  transition: color 120ms ease;',
        '}',
        '[data-rail-fold-root] [data-program-call="run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"],',
        '[data-rail-fold-root] [data-program-call="cua_run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"] {',
        '  position: relative;',
        '  width: calc(14px + var(--dsh-content-font-delta, 0px));',
        '  height: calc(14px + var(--dsh-content-font-delta, 0px));',
        '}',
        '[data-rail-fold-root] [data-program-call="run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"] > svg,',
        '[data-rail-fold-root] [data-program-call="cua_run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"] > svg {',
        '  opacity: 0 !important;',
        '}',
        '[data-rail-fold-root] [data-program-call="run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"]::before,',
        '[data-rail-fold-root] [data-program-call="cua_run_code"] > [class*="_root"] > [data-disclosure-header] [class*="_iconIdle"]::before {',
        '  content: "";',
        '  position: absolute;',
        '  inset: 0;',
        '  background-color: currentColor;',
        '  -webkit-mask: var(--pi-code-mask) center / contain no-repeat;',
        '  mask: var(--pi-code-mask) center / contain no-repeat;',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-prog-desc] {',
        '  color: var(--pi-muted) !important;',
        '  font-weight: 400 !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-prog-desc]::before {',
        '  content: "Codemode · ";',
        '  color: var(--pi-text-soft);',
        '  font-weight: 500;',
        '}',
        '[data-rail-fold-root] [data-disclosure-row]:hover [data-rail-fold-prog-desc]::before {',
        '  color: var(--pi-text);',
        '}',
        '[data-rail-fold-root] [data-disclosure-row]:hover [data-rail-fold-tool-title] {',
        '  color: var(--pi-text) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-tool-summary] { color: var(--pi-muted) !important; }',
        '[data-rail-fold-root] [data-inspect-scope][data-state="error"] [data-rail-fold-tool-summary] {',
        '  color: var(--pi-red) !important;',
        '}',
        '[data-rail-fold-root] [data-inspect-scope][data-state="stopped"] [data-rail-fold-tool-summary] {',
        '  color: var(--pi-yellow) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-tool-sep] { background: var(--pi-muted); opacity: .5; }',
        '/* Right-edge status glyph: calm sage check, red cross, amber dash or spinner. */',
        '[data-rail-fold-root] [data-rail-fold-tool-row]::after {',
        '  flex: none;',
        '  margin-left: 8px;',
        '  font-family: var(--ds-font-family-code);',
        '  font-size: 13px;',
        '  font-weight: 700;',
        '  line-height: 1;',
        '}',
        '[data-rail-fold-root] [data-inspect-scope][data-state="ok"] [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-program-call][data-state="ok"] > [class*="_root"] > [data-disclosure-header] > [data-rail-fold-tool-row]::after {',
        '  content: "✓";',
        '  color: var(--pi-green-soft);',
        '}',
        '[data-rail-fold-root] [data-inspect-scope][data-state="error"] [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-program-call][data-state="error"] > [class*="_root"] > [data-disclosure-header] > [data-rail-fold-tool-row]::after {',
        '  content: "✗";',
        '  color: var(--pi-red);',
        '}',
        '[data-rail-fold-root] [data-inspect-scope][data-state="stopped"] [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-program-call][data-state="stopped"] > [class*="_root"] > [data-disclosure-header] > [data-rail-fold-tool-row]::after {',
        '  content: "−";',
        '  color: var(--pi-yellow);',
        '}',
        '[data-rail-fold-root] [data-inspect-scope][data-state="running"] [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-inspect-scope][data-state="preparing"] [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-program-call][data-state="running"] > [class*="_root"] > [data-disclosure-header] > [data-rail-fold-tool-row]::after,',
        '[data-rail-fold-root] [data-program-call][data-state="preparing"] > [class*="_root"] > [data-disclosure-header] > [data-rail-fold-tool-row]::after {',
        '  content: "";',
        '  width: 12px;',
        '  height: 12px;',
        '  border: 2px solid color-mix(in srgb, var(--pi-accent) 28%, transparent);',
        '  border-top-color: var(--pi-accent);',
        '  border-radius: 50%;',
        '  animation: dsh-rail-fold-spin .7s linear infinite;',
        '}',
        '@keyframes dsh-rail-fold-spin { to { transform: rotate(360deg); } }',
        '@keyframes dsh-rail-fold-halo {',
        '  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--pi-accent) 48%, transparent); }',
        '  75% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--pi-accent) 0%, transparent); }',
        '  100% { box-shadow: 0 0 0 6px transparent; }',
        '}',
        '@keyframes dsh-rail-fold-wave {',
        '  0%, 100% { transform: scaleY(0.32); opacity: 0.42; }',
        '  50% { transform: scaleY(1); opacity: 1; }',
        '}',
        '@keyframes dsh-rail-fold-think-border {',
        '  0%, 100% { border-left-color: color-mix(in srgb, var(--pi-accent) 26%, transparent); }',
        '  50% { border-left-color: color-mix(in srgb, var(--pi-accent) 72%, transparent); }',
        '}',
        '@media (prefers-reduced-motion: reduce) {',
        '  [data-rail-fold-root] [data-rail-fold-tool-row]::after,',
        '  [data-rail-fold-root] [data-step-process-content] > [data-chat-flow-key]::before,',
        '  .dsh-rail-fold-wave > i,',
        '  .dsh-rail-fold-think-preview { animation: none !important; }',
        '}',
        '/* Expanded body: one rounded inset panel, not a card per tool row. */',
        '[data-rail-fold-root] [data-chat-call-id] [data-inspect-scope] [data-open] > :not([data-disclosure-header]):not([data-rail-fold-batch]):not([class*="_nested"]),',
        '[data-rail-fold-root] [data-program-call] > [data-open] > :not([data-disclosure-header]):not([data-rail-fold-batch]):not([class*="_nested"]) {',
        '  margin: 6px 0;',
        '  border: 1px solid var(--pi-border);',
        '  border-radius: 10px;',
        '  background: var(--pi-code);',
        '  padding: 8px 12px 10px;',
        '  overflow: hidden;',
        '}',
        '[data-rail-fold-root] [data-chat-call-id] [data-inspect-scope] [class*="_ioCard"] {',
        '  margin: 0 !important;',
        '  border-color: var(--pi-border) !important;',
        '  background: transparent !important;',
        '}',
        '[data-rail-fold-root] [class*="_ioLabel"] {',
        '  font-family: var(--ds-font-family-code);',
        '  font-size: 11px;',
        '  letter-spacing: .04em;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-label="input"] { color: var(--pi-accent) !important; }',
        '[data-rail-fold-root] [data-rail-fold-label="output"] { color: var(--pi-green) !important; }',
        '[data-rail-fold-root] [class*="_diffAdded"] { color: var(--pi-green) !important; }',
        '[data-rail-fold-root] [class*="_diffRemoved"] { color: var(--pi-red) !important; }',
        '[data-rail-fold-root] [class*="_ioText"][data-error] { color: var(--pi-red) !important; }',
        '/* Expanded edit diff: green/red line surfaces from DeepSeek tokens. */',
        '[data-rail-fold-root] [data-chat-call-id] [data-diff] [class*="_del"] {',
        '  color: var(--pi-diff-del) !important;',
        '  background: var(--dsw-alias-code-diff-deleted) !important;',
        '  box-shadow: inset 3px 0 0 var(--pi-red) !important;',
        '}',
        '[data-rail-fold-root] [data-chat-call-id] [data-diff] [class*="_add"] {',
        '  color: var(--pi-diff-add) !important;',
        '  background: var(--dsw-alias-code-diff-added) !important;',
        '  box-shadow: inset 3px 0 0 var(--pi-green) !important;',
        '}',
        '[data-rail-fold-root] [data-chat-call-id] [data-diff] [class*="_path"] {',
        '  color: var(--pi-accent) !important;',
        '  font-weight: 600 !important;',
        '}',
        '[data-rail-fold-root] [data-chat-call-id] [data-diff] [class*="_context"],',
        '[data-rail-fold-root] [data-chat-call-id] [data-diff] [class*="_gap"] {',
        '  color: var(--pi-muted) !important;',
        '}',
        '/* DeepSeek style reasoning: brand-blue spark, muted italic text, three-line preview. */',
        '[data-rail-fold-root] [data-variant="think"] [data-disclosure-row] {',
        '  color: var(--pi-muted);',
        '  font-style: italic;',
        '}',
        '[data-rail-fold-root] [data-variant="think"] [data-disclosure-row] > span:first-child,',
        '[data-rail-fold-root] [data-variant="think"] [data-disclosure-row] > button:first-child {',
        '  color: var(--pi-accent-soft) !important;',
        '  font-style: normal;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-think-title] {',
        '  color: var(--pi-accent-soft) !important;',
        '  font-style: normal !important;',
        '  font-weight: 500 !important;',
        '}',
        '[data-rail-fold-root] [data-variant="think"][data-state="running"] [data-disclosure-row] > span:first-child,',
        '[data-rail-fold-root] [data-variant="think"][data-state="running"] [data-disclosure-row] > button:first-child,',
        '[data-rail-fold-root] [data-variant="think"][data-state="running"] [data-rail-fold-think-title] {',
        '  color: var(--pi-accent) !important;',
        '  font-weight: 600 !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-think-summary] { color: var(--pi-muted) !important; }',
        '[data-rail-fold-root] [data-variant="think"].dsh-rail-fold-has-preview:not([data-expanded]) {',
        '  height: auto !important;',
        '  contain: none !important;',
        '}',
        '.dsh-rail-fold-wave {',
        '  display: inline-flex;',
        '  align-items: center;',
        '  gap: 2px;',
        '  height: 12px;',
        '  margin-left: 7px;',
        '  flex: none;',
        '}',
        '.dsh-rail-fold-wave > i {',
        '  display: block;',
        '  width: 2px;',
        '  height: 10px;',
        '  border-radius: 1px;',
        '  background: var(--pi-accent);',
        '  transform-origin: center;',
        '  animation: dsh-rail-fold-wave 1.05s ease-in-out infinite;',
        '}',
        '.dsh-rail-fold-wave > i:nth-child(2) { animation-delay: 160ms; }',
        '.dsh-rail-fold-wave > i:nth-child(3) { animation-delay: 320ms; }',
        '.dsh-rail-fold-think-preview {',
        '  display: flex;',
        '  flex-direction: column;',
        '  margin: 3px 0 4px 10px;',
        '  padding: 3px 10px 3px 10px;',
        '  border-left: 2px solid color-mix(in srgb, var(--pi-accent) 45%, transparent);',
        '  border-radius: 0 6px 6px 0;',
        '  background: linear-gradient(90deg, color-mix(in srgb, var(--pi-accent) 4.5%, transparent) 0%, transparent 88%);',
        '  cursor: pointer;',
        '  color: var(--pi-muted);',
        '  font-size: var(--dsh-content-font-size-secondary, 13px);',
        '  font-style: italic;',
        '  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));',
        '  animation: dsh-rail-fold-think-border 2s ease-in-out infinite;',
        '}',
        '.dsh-rail-fold-think-preview .dsh-rail-fold-preview-line {',
        '  overflow: hidden;',
        '  text-overflow: ellipsis;',
        '  white-space: nowrap;',
        '}',
        '.dsh-rail-fold-think-preview .dsh-rail-fold-preview-line:nth-child(1) { opacity: 0.72; }',
        '.dsh-rail-fold-think-preview .dsh-rail-fold-preview-line:nth-child(2) { opacity: 0.86; }',
        '.dsh-rail-fold-think-preview .dsh-rail-fold-preview-line:nth-child(3) { opacity: 1; }',
        '.dsh-rail-fold-think-preview .dsh-rail-fold-preview-hint {',
        '  color: var(--dsw-alias-label-caption);',
        '  font-size: 12px;',
        '  font-style: normal;',
        '  line-height: 18px;',
        '}',
        '[data-variant="think"][data-expanded] > .dsh-rail-fold-think-preview { display: none !important; }',
        '[data-rail-fold-root] [data-variant="think"][data-expanded] [class*="_thinkBody"] {',
        '  margin: 4px 0 6px 10px;',
        '  padding: 2px 0 2px 12px;',
        '  border-left: 2px solid color-mix(in srgb, var(--pi-accent) 26%, transparent);',
        '  border-radius: 0;',
        '  background: transparent;',
        '  color: var(--pi-muted);',
        '}',
        '@media (hover: hover) {',
        '  .dsh-rail-fold-think-preview:hover {',
        '    color: var(--pi-text);',
        '  }',
        '}',
        '/* Intermediate narration: quiet rail dot aligned with the left rail, no heavy avatar box. */',
        '[data-rail-fold-root] [data-rail-fold-intermediate]:not([hidden]) {',
        '  display: block;',
        '  box-sizing: border-box;',
        '  width: 100%;',
        '  position: relative;',
        '  padding: 2px 0 2px 30px;',
        '  color: var(--dsw-alias-label-secondary, var(--pi-text));',
        '}',
        '[data-rail-fold-root] [data-rail-fold-intermediate]:not([hidden])::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: 5px;',
        '  top: 10px;',
        '  width: 6px;',
        '  height: 6px;',
        '  border-radius: 50%;',
        '  background: var(--pi-rail-node);',
        '  z-index: 1;',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-intermediate]:not([hidden])::after {',
        '  content: "";',
        '  position: absolute;',
        '  left: 7.25px;',
        '  top: -6px;',
        '  bottom: -6px;',
        '  width: 1.5px;',
        '  background: var(--pi-rail);',
        '  pointer-events: none;',
        '}',
        '/* Final assistant reply: clean brand whale mark aligned to the rail axis, no heavy square border. */',
        '[data-rail-fold-root] [data-rail-fold-avatar]:not([hidden]) {',
        '  display: block;',
        '  box-sizing: border-box;',
        '  width: 100%;',
        '  position: relative;',
        '  margin-top: 4px;',
        '  padding: 4px 0 0 30px;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-avatar]:not([hidden])::after {',
        '  content: "";',
        '  position: absolute;',
        '  left: 0px;',
        '  top: 7px;',
        '  width: 17px;',
        '  height: 12.5px;',
        '  background-color: var(--pi-accent);',
        '  -webkit-mask: var(--pi-whale-mask) center / contain no-repeat;',
        '  mask: var(--pi-whale-mask) center / contain no-repeat;',
        '  pointer-events: none;',
        '}',
        '/* PTC sub-calls: borderless nested rail branch, no heavy background box. */',
        '[data-rail-fold-root] [data-rail-fold-batch] {',
        '  position: relative;',
        '  margin: 2px 0 4px 0 !important;',
        '  padding: 2px 0 2px 26px !important;',
        '  border: none !important;',
        '  border-left: none !important;',
        '  border-radius: 0;',
        '  background: transparent !important;',
        '  box-sizing: border-box;',
        '  display: flex !important;',
        '  flex-direction: column !important;',
        '  gap: 2px !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: 7.25px;',
        '  top: 10px;',
        '  bottom: 12px;',
        '  width: 1.5px;',
        '  border-radius: 1px;',
        '  background: var(--pi-rail);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-program-call] [class*="_nested"]:has([data-subcalls]) > :not([data-subcalls]):has([data-inspect-scope][data-tool="run_code"]:not([data-state="error"]):not([data-state="stopped"])),',
        '[data-rail-fold-root] [data-program-call] [class*="_nested"]:has([data-subcalls]) > :not([data-subcalls]):has([data-inspect-scope][data-tool="cua_run_code"]:not([data-state="error"]):not([data-state="stopped"])),',
        '[data-rail-fold-root] [data-program-call] [class*="_nested"]:has([data-subcalls]) > [data-inspect-scope]:not([data-state="error"]):not([data-state="stopped"]) {',
        '  display: none !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] > [data-inspect-scope],',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-subcalls] > [data-chat-call-id] {',
        '  position: relative;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] > [data-inspect-scope]::before,',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-subcalls] > [data-chat-call-id]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: -21.25px;',
        '  top: 9.5px;',
        '  width: 5.5px;',
        '  height: 5.5px;',
        '  box-sizing: border-box;',
        '  border: 1.5px solid var(--pi-rail-node);',
        '  border-radius: 50%;',
        '  background: var(--pi-bg);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] > [data-inspect-scope][data-state="ok"]::before,',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-subcalls] > [data-chat-call-id]:has([data-inspect-scope][data-state="ok"])::before {',
        '  border-color: color-mix(in srgb, var(--pi-green-soft) 52%, var(--pi-rail-node));',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] > [data-inspect-scope][data-state="error"]::before,',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-subcalls] > [data-chat-call-id]:has([data-inspect-scope][data-state="error"])::before {',
        '  border-color: var(--pi-red);',
        '  background: var(--pi-red);',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] > [data-inspect-scope][data-state="running"]::before,',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-subcalls] > [data-chat-call-id]:has([data-inspect-scope][data-state="running"])::before {',
        '  border-color: var(--pi-accent);',
        '  background: var(--pi-accent);',
        '  animation: dsh-rail-fold-halo 1.8s ease-out infinite;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-rail-fold-tool-title],',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-rail-fold-tool-summary] {',
        '  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px) !important;',
        '}',
        '[data-rail-fold-root] [data-rail-fold-batch] [data-rail-fold-tool-row] svg {',
        '  width: 12px;',
        '  height: 12px;',
        '}',
        '[data-rail-fold-root] [data-program-call] > [class*="_root"] > [data-disclosure-header] [class*="_count"] {',
        '  display: none !important;',
        '}',
        '[data-rail-fold-root] .dsh-rail-fold-call-count {',
        '  flex: none;',
        '  margin-left: 8px;',
        '  color: var(--pi-muted);',
        '  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);',
        '  line-height: inherit;',
        '  white-space: nowrap;',
        '  font-variant-numeric: tabular-nums;',
        '}',
        '/* Single-segment Turn summary row: minimal rail dot, no heavy bottom divider. */',
        '[data-rail-fold-root] button[data-turn-process] {',
        '  position: relative !important;',
        '  min-height: calc(30px + var(--dsh-content-font-delta, 0px)) !important;',
        '  height: auto !important;',
        '  padding: 4px 8px 4px 30px !important;',
        '  border-bottom: none !important;',
        '  border-radius: 7px !important;',
        '  color: var(--pi-text-soft) !important;',
        '  transition: background-color 120ms ease, color 120ms ease !important;',
        '}',
        '[data-rail-fold-root] button[data-turn-process]:hover {',
        '  background: color-mix(in srgb, var(--pi-text) 3.5%, transparent) !important;',
        '  color: var(--pi-text) !important;',
        '}',
        '[data-rail-fold-root] button[data-turn-process]::before {',
        '  content: "";',
        '  position: absolute;',
        '  left: 4px;',
        '  top: 50%;',
        '  width: 8px;',
        '  height: 8px;',
        '  margin-top: -4px;',
        '  box-sizing: border-box;',
        '  border: 1.5px solid var(--pi-accent-soft);',
        '  border-radius: 50%;',
        '  background: var(--pi-bg);',
        '  pointer-events: none;',
        '}',
        '[data-rail-fold-root] button[data-turn-process][data-rail-fold-turn-status="ok"]::before {',
        '  border-color: color-mix(in srgb, var(--pi-green-soft) 55%, var(--pi-rail-node));',
        '}',
        '[data-rail-fold-root] button[data-turn-process][data-rail-fold-turn-status="error"]::before {',
        '  border-color: var(--pi-red);',
        '  background: var(--pi-red);',
        '}',
        '[data-rail-fold-root] button[data-turn-process][data-rail-fold-turn-status="stopped"]::before {',
        '  border-color: var(--pi-yellow);',
        '}',
        '[data-rail-fold-root] .dsh-rail-fold-turn-stats {',
        '  flex: 0 1 auto;',
        '  min-width: 0;',
        '  overflow: hidden;',
        '  text-overflow: ellipsis;',
        '  margin-left: 6px;',
        '  color: var(--pi-muted);',
        '  font-size: var(--dsh-content-font-size-secondary, 13px);',
        '  line-height: inherit;',
        '  white-space: nowrap;',
        '  font-variant-numeric: tabular-nums;',
        '}',
        '[data-rail-fold-root] .dsh-rail-fold-stat-chips {',
        '  color: var(--dsw-alias-label-secondary, var(--pi-muted));',
        '}',
        '[data-rail-fold-root] .dsh-rail-fold-stat-add { color: var(--pi-green); font-weight: 600; }',
        '[data-rail-fold-root] .dsh-rail-fold-stat-del { color: var(--pi-red); font-weight: 600; }',
      ].join('\n')

      function reasoningLines(text) {
        var source = String(text || '').replace(/\r\n?/g, '\n').split('\n')
        var lines = []
        for (var index = 0; index < source.length; index += 1) {
          var line = source[index].replace(/\*\*/g, '').trim()
          if (line) lines.push(line)
        }
        return lines
      }

      function directChild(parent, className) {
        var children = parent.children
        for (var index = 0; index < children.length; index += 1) {
          var child = children[index]
          if (child.classList && child.classList.contains(className)) return child
        }
        return null
      }

      function findChatFlow(sessionId) {
        var containers = document.querySelectorAll('[data-conversation-session]')
        for (var index = 0; index < containers.length; index += 1) {
          var container = containers[index]
          if (container.getAttribute('data-conversation-session') !== sessionId) continue
          return container.querySelector('[data-chat-flow]')
        }
        return null
      }

      function bindToggle(preview) {
        if (preview.__railFoldToggleBound) return
        preview.__railFoldToggleBound = true
        preview.addEventListener('click', function (event) {
          event.preventDefault()
          event.stopPropagation()
          var holder = preview.parentElement
          if (!holder) return
          var header = holder.querySelector('[data-disclosure-row]')
          if (header) header.click()
        })
      }

      function humanizeToolLabel(raw) {
        var value = String(raw || 'tool').replace(/[_\-]+/g, ' ').trim()
        if (!value) return 'Tool'
        var parts = value.split(/\s+/)
        for (var index = 0; index < parts.length; index += 1) {
          parts[index] = parts[index].charAt(0).toUpperCase() + parts[index].slice(1)
        }
        return parts.join(' ')
      }

      function toolLabelForScope(scope) {
        var raw = scope.getAttribute('data-tool')
        var variant = scope.getAttribute('data-variant')
        if (raw === 'run_code' || raw === 'cua_run_code') {
          return scope.closest('[data-program-call]') ? 'Script' : 'Codemode'
        }
        if (raw === 'bash' || raw === 'command') return 'Bash'
        if (raw === 'apply_patch' || raw === 'edit') return 'Edit'
        if (raw === 'read_image') return 'Read Image'
        if (raw === 'web_search') return 'Web Search'
        if (raw === 'web_fetch') return 'Web Fetch'
        if (!raw) raw = scope.getAttribute('data-sample') || variant
        var label = humanizeToolLabel(raw)
        return PROGRAM_LABELS[label] || label
      }

      function setTitleLabel(title, label) {
        var leaves = title.hasAttribute('data-shimmer-text') || title.matches('[class*="_text"]')
          ? [title]
          : title.querySelectorAll('[class*="_text"]')
        for (var leafIndex = 0; leafIndex < leaves.length; leafIndex += 1) {
          var leaf = leaves[leafIndex]
          if (!leaf.hasAttribute('data-rail-fold-original-text')) {
            var original = leaf.hasAttribute('data-shimmer-text')
              ? leaf.getAttribute('data-shimmer-text')
              : leaf.textContent
            leaf.setAttribute('data-rail-fold-original-text', original)
          }
          if (leaf.hasAttribute('data-shimmer-text')) {
            if (leaf.getAttribute('data-shimmer-text') !== label) leaf.setAttribute('data-shimmer-text', label)
          } else if (leaf.textContent !== label) {
            leaf.textContent = label
          }
        }
      }

      function applyTitleLabel(root, label) {
        var titles = root.querySelectorAll('[class*="_title"]')
        for (var index = 0; index < titles.length; index += 1) setTitleLabel(titles[index], label)
      }

      function syncProgramCallCount(program, row) {
        var count = 0
        var countNode = row.querySelector('[class*="_count"]')
        if (countNode) {
          var match = String(countNode.textContent || '').match(/(\d+)/)
          if (match) {
            var parsed = parseInt(match[1], 10)
            if (isFinite(parsed) && parsed > 0) count = parsed
          }
        }
        if (count === 0) {
          var batch = program.querySelector('[data-rail-fold-batch], [class*="_nested"]')
          if (batch) {
            var subCalls = batch.querySelectorAll('[data-subcalls] > [data-chat-call-id]')
            for (var subIndex = 0; subIndex < subCalls.length; subIndex += 1) {
              if (subCalls[subIndex].closest('[data-program-call]') === program) count += 1
            }
            var omittedNodes = batch.querySelectorAll('[data-subcalls-omitted]')
            for (var omittedIndex = 0; omittedIndex < omittedNodes.length; omittedIndex += 1) {
              if (omittedNodes[omittedIndex].closest('[data-program-call]') !== program) continue
              var omittedCount = parseInt(omittedNodes[omittedIndex].getAttribute('data-subcalls-omitted') || '0', 10)
              if (isFinite(omittedCount) && omittedCount > 0) count += omittedCount
            }
          }
        }
        var existing = row.querySelector('[data-rail-fold-call-count]')
        if (count <= 1) {
          if (existing) existing.remove()
          return
        }
        if (!existing) {
          existing = document.createElement('span')
          existing.className = 'dsh-rail-fold-call-count'
          existing.setAttribute('data-rail-fold-call-count', '')
          row.appendChild(existing)
        }
        var label = '×' + count + ' calls'
        if (existing.textContent !== label) existing.textContent = label
      }

      function clickProgramRowSafely(program, row) {
        var previousFocus = document.activeElement
        try {
          program.__railFoldSynthesizing = true
          row.click()
        } finally {
          program.__railFoldSynthesizing = false
        }
        if (previousFocus && previousFocus !== row && !program.contains(previousFocus)
            && previousFocus.isConnected && typeof previousFocus.focus === 'function') {
          previousFocus.focus({ preventScroll: true })
        }
      }

      function enhanceProgramCall(program, root) {
        var row = program.querySelector('[data-disclosure-row]')
        if (!row) return
        row.setAttribute('data-rail-fold-tool-row', '')
        var progName = program.getAttribute('data-program-call')
        var isCodeProgram = progName === 'run_code' || progName === 'cua_run_code'
        var titles = row.querySelectorAll('[class*="_title"]')
        for (var titleIndex = 0; titleIndex < titles.length; titleIndex += 1) {
          var title = titles[titleIndex]
          title.setAttribute('data-rail-fold-tool-title', '')
          var sourceText = title.hasAttribute('data-rail-fold-original-text')
            ? title.getAttribute('data-rail-fold-original-text')
            : (title.hasAttribute('data-shimmer-text') ? title.getAttribute('data-shimmer-text') : title.textContent)
          var trimmed = String(sourceText || '').trim()
          var mapped = PROGRAM_LABELS[trimmed]
          if (isCodeProgram && (!title.matches('[class*="_description"]') || mapped !== undefined)) {
            title.removeAttribute('data-rail-fold-prog-desc')
            setTitleLabel(title, 'Codemode')
          } else if (isCodeProgram && title.matches('[class*="_description"]')) {
            title.setAttribute('data-rail-fold-prog-desc', '')
          } else if (mapped !== undefined) {
            title.removeAttribute('data-rail-fold-prog-desc')
            setTitleLabel(title, mapped)
          }
        }
        syncProgramCallCount(program, row)
        var details = row.querySelectorAll('[class*="_detail"]')
        for (var index = 0; index < details.length; index += 1) {
          var detail = details[index]
          var original = detail.hasAttribute('data-rail-fold-original-text')
            ? detail.getAttribute('data-rail-fold-original-text')
            : detail.textContent
          var text = PROGRAM_DETAILS[String(original || '').trim()]
          if (text === undefined) continue
          if (!detail.hasAttribute('data-rail-fold-original-text')) {
            detail.setAttribute('data-rail-fold-original-text', original)
          }
          if (detail.textContent !== text) detail.textContent = text
        }
        if (root && row.hasAttribute('data-expandable')) {
          var callHolder = program.closest('[data-chat-call-id]')
          var callId = callHolder ? callHolder.getAttribute('data-chat-call-id') : null
          var manual = root.__railFoldManualPrograms
          var progState = program.getAttribute('data-state')
          if (callId && (!manual || !manual.has(callId)) && progState === 'running') {
            var autoExpanded = root.__railFoldAutoExpandedPrograms || (root.__railFoldAutoExpandedPrograms = new Set())
            autoExpanded.add(callId)
            if (row.getAttribute('aria-expanded') !== 'true') {
              clickProgramRowSafely(program, row)
            }
          }
        }
      }

      function setPreviewLines(preview, lines, hint) {
        var wanted = lines.concat(hint ? [hint] : [])
        var key = wanted.join('\n')
        if (preview.__railFoldKey === key) return
        preview.__railFoldKey = key
        var nodes = []
        for (var index = 0; index < lines.length; index += 1) {
          var lineNode = document.createElement('div')
          lineNode.className = 'dsh-rail-fold-preview-line'
          lineNode.textContent = lines[index]
          nodes.push(lineNode)
        }
        if (hint) {
          var hintNode = document.createElement('div')
          hintNode.className = 'dsh-rail-fold-preview-hint'
          hintNode.textContent = hint
          nodes.push(hintNode)
        }
        preview.replaceChildren.apply(preview, nodes)
      }

      function hideBuiltInThinkSummary(thinkRoot, hidden) {
        var separators = thinkRoot.querySelectorAll('[data-disclosure-row] [data-shimmer-decoration]')
        for (var index = 0; index < separators.length; index += 1) {
          var separator = separators[index]
          var summary = separator.nextElementSibling
          if (hidden) {
            separator.setAttribute('data-rail-fold-hidden', '')
            if (summary) summary.setAttribute('data-rail-fold-hidden', '')
          } else {
            separator.removeAttribute('data-rail-fold-hidden')
            if (summary) summary.removeAttribute('data-rail-fold-hidden')
          }
        }
      }

      function syncThinkWave(header, running) {
        if (!header) return
        var existing = header.querySelector('.dsh-rail-fold-wave')
        if (!running) {
          if (existing) existing.remove()
          return
        }
        if (existing) return
        var title = header.querySelector('[data-rail-fold-think-title]')
        if (!title || !title.parentNode) return
        var wave = document.createElement('i')
        wave.className = 'dsh-rail-fold-wave'
        wave.setAttribute('aria-hidden', 'true')
        for (var bar = 0; bar < 3; bar += 1) wave.appendChild(document.createElement('i'))
        title.parentNode.insertBefore(wave, title.nextSibling)
      }

      function enhanceThink(thinkRoot, text) {
        var lines = reasoningLines(text)
        var preview = directChild(thinkRoot, THINK_PREVIEW_CLASS)
        var header = thinkRoot.querySelector('[data-disclosure-row]')
        if (header) {
          var separator = header.querySelector('[data-shimmer-decoration]')
          var titles = header.querySelectorAll('[class*="_title"]')
          for (var titleIndex = 0; titleIndex < titles.length; titleIndex += 1) {
            titles[titleIndex].setAttribute('data-rail-fold-think-title', '')
          }
          applyTitleLabel(header, 'Thinking')
          if (separator) {
            var summary = separator.nextElementSibling
            if (summary) summary.setAttribute('data-rail-fold-think-summary', '')
          }
        }
        var running = thinkRoot.getAttribute('data-state') === 'running'
        syncThinkWave(header, running)
        if (!running || lines.length === 0) {
          if (preview) preview.remove()
          thinkRoot.classList.remove('dsh-rail-fold-has-preview')
          hideBuiltInThinkSummary(thinkRoot, false)
          return
        }
        hideBuiltInThinkSummary(thinkRoot, true)
        thinkRoot.classList.add('dsh-rail-fold-has-preview')
        var visible = lines.slice(-THINK_PREVIEW_LINES)
        var hiddenCount = lines.length - visible.length
        var hint = ''
        if (hiddenCount > 0) {
          hint = '… ' + hiddenCount + ' more ' + (hiddenCount === 1 ? 'line' : 'lines')
        }
        if (!preview) {
          preview = document.createElement('div')
          preview.className = THINK_PREVIEW_CLASS
          bindToggle(preview)
          thinkRoot.appendChild(preview)
        }
        setPreviewLines(preview, visible, hint)
      }

      function enhanceTool(scope) {
        var row = scope.querySelector('[data-disclosure-row]')
        if (row) {
          row.setAttribute('data-rail-fold-tool-row', '')
          var separator = row.querySelector('[data-shimmer-decoration]')
          if (separator) separator.setAttribute('data-rail-fold-tool-sep', '')
          var titles = row.querySelectorAll('[class*="_title"]')
          for (var titleIndex = 0; titleIndex < titles.length; titleIndex += 1) {
            titles[titleIndex].setAttribute('data-rail-fold-tool-title', '')
          }
          applyTitleLabel(row, toolLabelForScope(scope))
          var summaryNode = separator ? separator.nextElementSibling : row.querySelector('[class*="_summary"]')
          if (summaryNode) summaryNode.setAttribute('data-rail-fold-tool-summary', '')
        }
        var labels = scope.querySelectorAll('[class*="_ioLabel"]')
        for (var labelIndex = 0; labelIndex < labels.length; labelIndex += 1) {
          var label = labels[labelIndex]
          var labelText = String(label.textContent || '').toLowerCase()
          var isOutput = labelText.indexOf('out') !== -1 || labelText.indexOf('输出') !== -1
          label.setAttribute('data-rail-fold-label', isOutput ? 'output' : 'input')
          if (!label.hasAttribute('data-rail-fold-original-text')) {
            label.setAttribute('data-rail-fold-original-text', label.textContent)
          }
          var displayLabel = isOutput ? 'Output' : 'Input'
          if (label.textContent !== displayLabel) label.textContent = displayLabel
        }
      }

      function enhanceContextRows(wrapper) {
        var rows = wrapper.querySelectorAll('[data-step-process-content] [data-disclosure-row]')
        for (var index = 0; index < rows.length; index += 1) {
          var row = rows[index]
          if (row.closest('[data-variant="think"]')) continue
          var titles = row.querySelectorAll('[class*="_title"]')
          for (var titleIndex = 0; titleIndex < titles.length; titleIndex += 1) {
            var title = titles[titleIndex]
            var current = String(title.textContent || '').trim()
            var mapped = PROGRAM_LABELS[current]
            if (mapped !== undefined) {
              title.setAttribute('data-rail-fold-tool-title', '')
              setTitleLabel(title, mapped)
            }
          }
          var separator = row.querySelector('[data-shimmer-decoration]')
          var summaryNode = separator ? separator.nextElementSibling : row.querySelector('[class*="_summary"]')
          if (summaryNode) summaryNode.setAttribute('data-rail-fold-tool-summary', '')
        }
      }

      function enhanceAssistantNode(wrapper, node) {
        var blocks = node.data && Array.isArray(node.data.blocks) ? node.data.blocks : []
        var reasoning = []
        var hasReply = false
        for (var index = 0; index < blocks.length; index += 1) {
          var block = blocks[index]
          if (block && block.kind === 'reasoning' && typeof block.text === 'string' && block.text.trim()) {
            reasoning.push(block.text)
          }
          if (block && block.kind !== 'reasoning' && block.kind !== 'tool-call') {
            if (block.kind !== 'text' || (typeof block.text === 'string' && block.text.trim() !== '')) {
              hasReply = true
            }
          }
        }
        var thinkRoots = wrapper.querySelectorAll('[data-variant="think"]')
        var limit = Math.min(thinkRoots.length, reasoning.length)
        for (var thinkIndex = 0; thinkIndex < limit; thinkIndex += 1) {
          enhanceThink(thinkRoots[thinkIndex], reasoning[thinkIndex])
        }
        enhanceContextRows(wrapper)
        if (wrapper.getAttribute('data-chat-group-part') === 'response' && hasReply) {
          wrapper.setAttribute('data-rail-fold-has-reply', '1')
        } else {
          wrapper.removeAttribute('data-rail-fold-has-reply')
          wrapper.removeAttribute('data-rail-fold-avatar')
          wrapper.removeAttribute('data-rail-fold-intermediate')
        }
      }

      function enhanceNestedBatches(wrapper) {
        var batches = wrapper.querySelectorAll('[class*="_nested"]')
        for (var batchIndex = 0; batchIndex < batches.length; batchIndex += 1) {
          batches[batchIndex].setAttribute('data-rail-fold-batch', '')
        }
        var staleRows = wrapper.querySelectorAll('[data-rail-fold-batch-row]')
        for (var staleIndex = 0; staleIndex < staleRows.length; staleIndex += 1) {
          staleRows[staleIndex].removeAttribute('data-rail-fold-batch-row')
        }
        for (var index = 0; index < batches.length; index += 1) {
          var batch = batches[index]
          batch.removeAttribute('data-rail-fold-batch-meta')
          var rows = batch.querySelectorAll('[data-rail-fold-tool-row]')
          for (var rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
            var row = rows[rowIndex]
            if (row.closest('[data-rail-fold-batch]') !== batch) continue
            row.setAttribute('data-rail-fold-batch-row', '')
          }
        }
      }

      function sumDiffTotals(groups) {
        var added = 0
        var removed = 0
        for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
          var group = groups[groupIndex]
          var addNodes = group.querySelectorAll('[class*="_diffAdded"]')
          for (var addIndex = 0; addIndex < addNodes.length; addIndex += 1) {
            if (addNodes[addIndex].closest('[aria-hidden="true"]')) continue
            var addCount = parseInt(String(addNodes[addIndex].textContent || '').replace(/[^0-9]/g, ''), 10)
            if (!isNaN(addCount)) added += addCount
          }
          var removeNodes = group.querySelectorAll('[class*="_diffRemoved"]')
          for (var removeIndex = 0; removeIndex < removeNodes.length; removeIndex += 1) {
            if (removeNodes[removeIndex].closest('[aria-hidden="true"]')) continue
            var removeCount = parseInt(String(removeNodes[removeIndex].textContent || '').replace(/[^0-9]/g, ''), 10)
            if (!isNaN(removeCount)) removed += removeCount
          }
        }
        return { added: added, removed: removed }
      }

      function isSubagentToolName(name) {
        return name === 'subagent' || String(name || '').indexOf('subagent_') === 0
      }

      function flowRootToolName(flowItem) {
        var program = flowItem.querySelector('[data-program-call]')
        if (program) return program.getAttribute('data-program-call') || ''
        var scope = flowItem.querySelector('[data-inspect-scope]')
        return scope ? scope.getAttribute('data-tool') || '' : ''
      }

      var SHORT_TOOL_NAMES = {
        'Edit File': 'Edit',
        'Edit': 'Edit',
        'Run Command': 'Bash',
        'Bash': 'Bash',
        'Codemode': 'Codemode',
        'Script': 'Script',
        'Read File': 'Read',
        'Find Text': 'Search',
        'Manage Tasks': 'Tasks',
        'Context Injection': 'Context',
        'Read Session': 'Session',
        'Web Search': 'Web',
        'Web Fetch': 'Fetch',
        'Tool Call': 'Tool',
        'Ask Question': 'Ask',
        'Load Skill': 'Skill',
        'Present File': 'Present',
        'Manage Plugin': 'Plugin',
        'Computer Use': 'Computer',
        'Browser Use': 'Browser',
      }

      function chatTurnOf(element) {
        if (!element) return null
        if (element.hasAttribute('data-chat-turn')) return element.getAttribute('data-chat-turn')
        var holder = element.closest('[data-chat-turn]')
        return holder ? holder.getAttribute('data-chat-turn') : null
      }

      function parseRowRepeat(row) {
        if (!row) return 1
        var match = String(row.textContent || '').match(/[×x]\s*(\d+)/)
        if (!match) return 1
        var count = parseInt(match[1], 10)
        return isFinite(count) && count > 1 ? count : 1
      }

      function shortNameForToolCall(call, scope, program) {
        var label = ''
        if (program) {
          var progName = program.getAttribute('data-program-call')
          if (progName === 'run_code' || progName === 'cua_run_code') return 'Codemode'
          var progTitle = program.querySelector('[data-rail-fold-tool-title], [class*="_title"]')
          label = progTitle ? String(progTitle.textContent || '').trim() : ''
          if (!label) label = humanizeToolLabel(progName)
        } else if (scope) {
          label = toolLabelForScope(scope)
        } else {
          var title = call.querySelector('[data-rail-fold-tool-title], [class*="_title"]')
          label = title ? String(title.textContent || '').trim() : 'Tool'
        }
        label = label.replace(/\s*[×x]\s*\d+$/, '').trim()
        return SHORT_TOOL_NAMES[label] || label || 'Tool'
      }

      function countRoundStats(groups) {
        var toolCount = 0
        var subagentCount = 0
        var thoughtCount = 0
        var hasError = false
        var hasStopped = false
        var hasRunning = false
        var toolOrder = []
        var toolCounts = Object.create(null)

        function addChip(name, repeat) {
          if (!toolCounts[name]) {
            toolCounts[name] = 0
            toolOrder.push(name)
          }
          toolCounts[name] += repeat
        }

        for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
          var group = groups[groupIndex]
          var thinks = group.querySelectorAll('[data-variant="think"]')
          thoughtCount += thinks.length
          for (var thinkIndex = 0; thinkIndex < thinks.length; thinkIndex += 1) {
            if (thinks[thinkIndex].getAttribute('data-state') === 'running') hasRunning = true
          }

          var calls = group.querySelectorAll('[data-chat-flow-kind="tool-call"]')
          for (var callIndex = 0; callIndex < calls.length; callIndex += 1) {
            var call = calls[callIndex]
            var program = call.querySelector('[data-program-call]')
            var scope = call.querySelector('[data-inspect-scope]')
            var stateEl = program || scope
            var state = stateEl ? stateEl.getAttribute('data-state') : ''
            if (state === 'error') hasError = true
            else if (state === 'stopped') hasStopped = true
            else if (state === 'running' || state === 'preparing') hasRunning = true

            if (isSubagentToolName(flowRootToolName(call))) subagentCount += 1
            else toolCount += 1

            var row = call.querySelector('[data-disclosure-row]')
            addChip(shortNameForToolCall(call, scope, program), parseRowRepeat(row))
          }

          var extraRows = group.querySelectorAll('[data-step-process-content] [data-disclosure-row]')
          for (var extraIndex = 0; extraIndex < extraRows.length; extraIndex += 1) {
            var extraRow = extraRows[extraIndex]
            if (extraRow.closest('[data-variant="think"]') || extraRow.closest('[data-chat-flow-kind="tool-call"]')) continue
            var extraTitle = extraRow.querySelector('[class*="_title"]')
            var extraText = extraTitle ? String(extraTitle.textContent || '').trim() : ''
            if (extraText === 'Context Injection' || extraText === '上下文注入') {
              addChip('Context', 1)
            }
          }
        }

        var chips = []
        var maxChips = Math.min(toolOrder.length, 4)
        for (var chipIndex = 0; chipIndex < maxChips; chipIndex += 1) {
          var chipName = toolOrder[chipIndex]
          var chipCount = toolCounts[chipName]
          chips.push(chipCount > 1 ? chipName + ' ×' + chipCount : chipName)
        }
        if (toolOrder.length > maxChips) chips.push('+' + (toolOrder.length - maxChips))

        var status = 'thought'
        if (hasRunning) status = 'running'
        else if (hasError) status = 'error'
        else if (hasStopped) status = 'stopped'
        else if (toolCount > 0 || subagentCount > 0) status = 'ok'

        return {
          toolCount: toolCount,
          subagentCount: subagentCount,
          thoughtCount: thoughtCount,
          chips: chips,
          status: status,
          totals: sumDiffTotals(groups),
        }
      }

      function buildStatsData(toolCount, subagentCount, totals, extra) {
        var parts = []
        var includeCounts = !(extra && extra.omitCounts)
        if (includeCounts) {
          if (toolCount > 0) parts.push(toolCount + (toolCount === 1 ? ' tool' : ' tools'))
          if (subagentCount > 0) parts.push(subagentCount + (subagentCount === 1 ? ' subagent' : ' subagents'))
        }
        var chipsText = extra && extra.chips && extra.chips.length > 0 ? extra.chips.join(', ') : ''
        var hasDiff = totals.added > 0 || totals.removed > 0
        if (parts.length === 0 && !chipsText && !hasDiff) return null
        return {
          parts: parts,
          chipsText: chipsText,
          hasDiff: hasDiff,
          added: totals.added,
          removed: totals.removed,
          key: parts.join('|') + '|' + chipsText + '|' + totals.added + '|' + totals.removed,
        }
      }

      function fillStats(stats, data) {
        if (stats.__railFoldStatsKey === data.key) return
        stats.__railFoldStatsKey = data.key
        var nodes = []
        var hasPrefix = false
        if (data.parts.length > 0) {
          nodes.push(document.createTextNode('· ' + data.parts.join(' · ')))
          hasPrefix = true
        }
        if (data.chipsText) {
          nodes.push(document.createTextNode(' · '))
          var chipsNode = document.createElement('span')
          chipsNode.className = 'dsh-rail-fold-stat-chips'
          chipsNode.textContent = data.chipsText
          nodes.push(chipsNode)
          hasPrefix = true
        }
        if (data.hasDiff) {
          if (hasPrefix) nodes.push(document.createTextNode(' · '))
          else nodes.push(document.createTextNode('· '))
          if (data.added > 0) {
            var addedNode = document.createElement('span')
            addedNode.className = 'dsh-rail-fold-stat-add'
            addedNode.textContent = '+' + data.added
            nodes.push(addedNode)
          }
          if (data.added > 0 && data.removed > 0) nodes.push(document.createTextNode(' '))
          if (data.removed > 0) {
            var removedNode = document.createElement('span')
            removedNode.className = 'dsh-rail-fold-stat-del'
            removedNode.textContent = '−' + data.removed
            nodes.push(removedNode)
          }
        }
        stats.replaceChildren.apply(stats, nodes)
      }

      function removeTurnStats(button) {
        var stats = button.querySelector('[data-rail-fold-turn-stats]')
        if (stats) stats.remove()
      }

      function ensureTurnStats(button, before) {
        var stats = button.querySelector('[data-rail-fold-turn-stats]')
        if (!stats) {
          stats = document.createElement('span')
          stats.setAttribute('data-rail-fold-turn-stats', '')
          stats.className = 'dsh-rail-fold-turn-stats'
        }
        if (before) {
          if (before.nextSibling !== stats) before.parentNode.insertBefore(stats, before.nextSibling)
        } else if (button.lastElementChild !== stats) {
          button.appendChild(stats)
        }
        return stats
      }

      function syncTurnStats(button, root) {
        var turn = button.getAttribute('data-turn-process')
        var label = button.querySelector('[data-rail-fold-turn-label]')
        var text = label ? label.getAttribute('data-rail-fold-turn-label') : ''
        if (!turn || !label || !/^(?:Thought|Failed|Stopped)/.test(text || '') || button.closest('[data-rail-fold-hidden]')) {
          button.removeAttribute('data-rail-fold-turn-status')
          removeTurnStats(button)
          return
        }
        var escapedTurn = String(turn).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
        var groups = root.querySelectorAll('[data-chat-group-key][data-chat-turn="' + escapedTurn + '"]')
        var counts = countRoundStats(groups)
        var turnStatus = counts.status === 'error' || counts.status === 'stopped' || counts.status === 'ok'
          ? counts.status
          : (text.indexOf('Failed') === 0 ? 'error' : text.indexOf('Stopped') === 0 ? 'stopped' : 'ok')
        button.setAttribute('data-rail-fold-turn-status', turnStatus)
        var toolCount = Number(button.getAttribute('data-turn-process-tool-calls') || 0)
        var subagentCount = Number(button.getAttribute('data-turn-process-subagents') || 0)
        if (!isFinite(toolCount) || toolCount < 0) toolCount = 0
        if (!isFinite(subagentCount) || subagentCount < 0) subagentCount = 0
        if (toolCount === 0 && counts.toolCount > 0) toolCount = counts.toolCount
        if (subagentCount === 0 && counts.subagentCount > 0) subagentCount = counts.subagentCount
        var data = buildStatsData(toolCount, subagentCount, counts.totals, { chips: counts.chips })
        if (!data) {
          removeTurnStats(button)
          return
        }
        fillStats(ensureTurnStats(button, label), data)
      }

      function syncAllTurnStats(root) {
        var buttons = root.querySelectorAll('button[data-turn-process]')
        for (var index = 0; index < buttons.length; index += 1) syncTurnStats(buttons[index], root)
      }

      function enhanceToolNode(wrapper, root) {
        var scopes = wrapper.querySelectorAll('[data-inspect-scope]')
        for (var index = 0; index < scopes.length; index += 1) enhanceTool(scopes[index])
        var programs = wrapper.querySelectorAll('[data-program-call]')
        for (var programIndex = 0; programIndex < programs.length; programIndex += 1) {
          enhanceProgramCall(programs[programIndex], root)
        }
        enhanceNestedBatches(wrapper)
      }

      function englishTurnProcessText(text) {
        return String(text || '')
          .replace(/处理失败/g, 'Failed')
          .replace(/已停止/g, 'Stopped')
          .replace(/已完成，用时\s*/g, 'Thought for ')
          .replace(/已完成/g, 'Thought')
          .replace(/Completed in\s*/g, 'Thought for ')
          .replace(/Completed/g, 'Thought')
          .replace(/(\d+)\s*小时/g, '$1h ')
          .replace(/(\d+)\s*分/g, '$1m ')
          .replace(/(\d+)\s*秒/g, '$1s')
          .replace(/\s+/g, ' ')
          .trim()
      }

      function syncManagedTurn(groups, button, expanded) {
        for (var index = 0; index < groups.length; index += 1) {
          if (expanded) groups[index].removeAttribute('data-rail-fold-group-collapsed')
          else groups[index].setAttribute('data-rail-fold-group-collapsed', '')
        }
        if (expanded) button.setAttribute('data-rail-fold-turn-open', '')
        else button.removeAttribute('data-rail-fold-turn-open')
        var ariaExpanded = expanded ? 'true' : 'false'
        if (button.getAttribute('aria-expanded') !== ariaExpanded) {
          button.setAttribute('aria-expanded', ariaExpanded)
        }
      }

      function captureOriginalTurnAttrs(button) {
        if (!button.hasAttribute('data-rail-fold-original-disabled')) {
          button.setAttribute('data-rail-fold-original-disabled', button.hasAttribute('disabled') ? '1' : '0')
        }
        if (!button.hasAttribute('data-rail-fold-original-aria-expanded')) {
          button.setAttribute(
            'data-rail-fold-original-aria-expanded',
            button.hasAttribute('aria-expanded') ? button.getAttribute('aria-expanded') : '__absent__',
          )
        }
      }

      function restoreOriginalTurnAttrs(button) {
        var originalDisabled = button.getAttribute('data-rail-fold-original-disabled')
        if (originalDisabled === '0') button.removeAttribute('disabled')
        else button.setAttribute('disabled', '')
        var originalExpanded = button.getAttribute('data-rail-fold-original-aria-expanded')
        if (originalExpanded === null || originalExpanded === '__absent__') button.removeAttribute('aria-expanded')
        else button.setAttribute('aria-expanded', originalExpanded)
        button.removeAttribute('data-rail-fold-original-disabled')
        button.removeAttribute('data-rail-fold-original-aria-expanded')
      }

      function syncSegmentToggle(toggle, items, expanded) {
        for (var index = 0; index < items.length; index += 1) {
          if (expanded) items[index].removeAttribute('data-rail-fold-group-collapsed')
          else items[index].setAttribute('data-rail-fold-group-collapsed', '')
        }
        if (expanded) toggle.setAttribute('data-rail-fold-seg-open', '')
        else toggle.removeAttribute('data-rail-fold-seg-open')
        var ariaExpanded = expanded ? 'true' : 'false'
        if (toggle.getAttribute('aria-expanded') !== ariaExpanded) {
          toggle.setAttribute('aria-expanded', ariaExpanded)
        }
      }

      function escapeAttr(value) {
        return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
      }

      function collectTurnHumanSegments(root, turn) {
        var entries = root.querySelectorAll('[data-chat-flow-key]')
        var segments = []
        var current = { key: turn + ':head', groups: [], replies: [], items: [] }
        segments.push(current)
        for (var index = 0; index < entries.length; index += 1) {
          var entry = entries[index]
          if (chatTurnOf(entry) !== turn) continue
          var nested = false
          for (var parent = entry.parentElement; parent && parent !== root; parent = parent.parentElement) {
            if (parent.hasAttribute('data-chat-flow-key') || parent.hasAttribute('data-chat-group-key')) {
              nested = true
              break
            }
          }
          if (nested) continue
          if (entry.querySelector('button[data-turn-process]') || entry.getAttribute('data-chat-flow-kind') === 'turn-process') continue
          var kind = entry.getAttribute('data-chat-flow-kind')
          if (kind === 'user' || kind === 'steering' || kind === 'question-reply') {
            var promptKey = entry.getAttribute('data-chat-flow-key') || String(segments.length)
            current = { key: turn + ':' + promptKey, promptNode: entry, groups: [], replies: [], items: [] }
            segments.push(current)
            continue
          }
          current.items.push(entry)
          if (entry.hasAttribute('data-chat-group-key')) {
            current.groups.push(entry)
          } else if (
            entry.hasAttribute('data-rail-fold-has-reply')
            || entry.getAttribute('data-chat-group-part') === 'response'
            || kind === 'assistant-step'
          ) {
            if (String(entry.textContent || '').trim() !== '') current.replies.push(entry)
          }
        }
        var filled = []
        for (var segIndex = 0; segIndex < segments.length; segIndex += 1) {
          if (segments[segIndex].items.length > 0) filled.push(segments[segIndex])
        }
        return filled
      }

      function turnClosedTitle(root, turn) {
        var button = root.querySelector('button[data-turn-process="' + escapeAttr(turn) + '"]')
        if (!button) return null
        var label = button.querySelector('span')
        if (!label) return null
        var text = englishTurnProcessText(label.textContent)
        if (!/^(?:Thought|Stopped|Failed)/.test(text)) return null
        return { button: button, text: text }
      }

      function ensureSegmentRow(root, turn, segKey, anchorItem) {
        var row = root.querySelector('[data-rail-fold-seg-row="' + escapeAttr(segKey) + '"]')
        if (!row) {
          row = document.createElement('div')
          row.className = 'dsh-rail-fold-seg-row'
          row.setAttribute('data-rail-fold-seg-row', segKey)
          row.setAttribute('data-chat-turn', turn)
          var toggle = document.createElement('button')
          toggle.type = 'button'
          toggle.setAttribute('data-rail-fold-seg-toggle', segKey)
          var titleSpan = document.createElement('span')
          titleSpan.setAttribute('data-rail-fold-seg-title', '')
          toggle.appendChild(titleSpan)
          row.appendChild(toggle)
        }
        if (anchorItem && anchorItem.parentNode && row.nextElementSibling !== anchorItem) {
          anchorItem.parentNode.insertBefore(row, anchorItem)
        }
        return row
      }

      function updateSegmentToggleHeader(toggle, title, dotStatus, counts, replyCount, isSuperseded) {
        var titleSpan = toggle.querySelector('[data-rail-fold-seg-title]')
        if (titleSpan && titleSpan.textContent !== title) titleSpan.textContent = title
        toggle.setAttribute('data-rail-fold-turn-status', dotStatus)
        var data = buildStatsData(counts.toolCount, counts.subagentCount, counts.totals, {
          chips: counts.chips,
          omitCounts: isSuperseded && counts.thoughtCount === 0,
        })
        if (!data && replyCount > 0) {
          data = {
            parts: [replyCount + (replyCount === 1 ? ' reply' : ' replies')],
            chipsText: '',
            hasDiff: false,
            added: 0,
            removed: 0,
            key: 'replies:' + replyCount,
          }
        }
        if (!data) {
          removeTurnStats(toggle)
          return
        }
        fillStats(ensureTurnStats(toggle, titleSpan), data)
      }

      function foldTargetsForSegment(seg, collapseReplies) {
        if (collapseReplies) return seg.items
        return seg.groups.length > 0 ? seg.groups : seg.items
      }

      function syncAllTurnSegments(root) {
        var flowEntries = root.querySelectorAll('[data-chat-flow-key][data-chat-turn]')
        var turns = []
        var seenTurns = Object.create(null)
        for (var i = 0; i < flowEntries.length; i += 1) {
          var t = flowEntries[i].getAttribute('data-chat-turn')
          if (t && !seenTurns[t]) {
            seenTurns[t] = true
            turns.push(t)
          }
        }

        var openSegments = root.__railFoldOpenSegments || (root.__railFoldOpenSegments = new Set())
        var activeSegKeys = Object.create(null)

        for (var turnIndex = 0; turnIndex < turns.length; turnIndex += 1) {
          var turn = turns[turnIndex]
          var segments = collectTurnHumanSegments(root, turn)
          if (segments.length <= 1) {
            if (segments.length === 1) {
              var singleClosed = turnClosedTitle(root, turn)
              var singleManaged = singleClosed && (
                /^(?:Stopped|Failed)/.test(singleClosed.text)
                || singleClosed.button.hasAttribute('disabled')
                || singleClosed.button.hasAttribute('data-rail-fold-turn-managed')
              )
              if (!singleManaged) {
                for (var clearIdx = 0; clearIdx < segments[0].items.length; clearIdx += 1) {
                  segments[0].items[clearIdx].removeAttribute('data-rail-fold-group-collapsed')
                }
              }
            }
            continue
          }

          var closedInfo = turnClosedTitle(root, turn)
          var lastIdx = segments.length - 1

          for (var segIndex = 0; segIndex < segments.length; segIndex += 1) {
            var seg = segments[segIndex]
            var isSuperseded = segIndex < lastIdx
            if (!isSuperseded && !closedInfo) {
              for (var liveIdx = 0; liveIdx < seg.items.length; liveIdx += 1) {
                seg.items[liveIdx].removeAttribute('data-rail-fold-group-collapsed')
              }
              continue
            }

            activeSegKeys[seg.key] = true
            collapseAutoExpandedPrograms(seg.groups, root)

            var counts = countRoundStats(seg.groups)
            var row = ensureSegmentRow(root, turn, seg.key, seg.items[0])
            var toggle = row.querySelector('[data-rail-fold-seg-toggle]')
            var foldTargets = foldTargetsForSegment(
              seg,
              isSuperseded || (closedInfo !== null && /^(?:Stopped|Failed)/.test(closedInfo.text)),
            )

            row.__railFoldSeg = { key: seg.key, items: foldTargets, toggle: toggle }

            var title
            var dotStatus
            if (isSuperseded) {
              title = counts.thoughtCount > 0
                ? 'Interrupted · ' + counts.thoughtCount + (counts.thoughtCount === 1 ? ' thought' : ' thoughts')
                : 'Interrupted'
              dotStatus = counts.status === 'error' ? 'error' : 'stopped'
            } else {
              title = closedInfo.text
              dotStatus = counts.status === 'error' || counts.status === 'stopped' || counts.status === 'ok'
                ? counts.status
                : (title.indexOf('Failed') === 0 ? 'error' : title.indexOf('Stopped') === 0 ? 'stopped' : 'ok')
            }

            updateSegmentToggleHeader(toggle, title, dotStatus, counts, seg.replies.length, isSuperseded)
            syncSegmentToggle(toggle, foldTargets, openSegments.has(seg.key))
          }
        }

        var existingRows = root.querySelectorAll('[data-rail-fold-seg-row]')
        for (var rowIndex = 0; rowIndex < existingRows.length; rowIndex += 1) {
          var existing = existingRows[rowIndex]
          var key = existing.getAttribute('data-rail-fold-seg-row')
          if (!key || !activeSegKeys[key]) {
            if (existing.__railFoldSeg && existing.__railFoldSeg.items) {
              var oldItems = existing.__railFoldSeg.items
              for (var oldIdx = 0; oldIdx < oldItems.length; oldIdx += 1) {
                oldItems[oldIdx].removeAttribute('data-rail-fold-group-collapsed')
              }
            }
            existing.remove()
          }
        }
      }

      function bindTurnFoldToggle(root) {
        if (root.__railFoldClick) return
        var handler = function (event) {
          var target = event.target
          var programRow = target && target.closest
            ? target.closest('[data-program-call] [data-disclosure-row]')
            : null
          if (programRow && root.contains(programRow)) {
            var program = programRow.closest('[data-program-call]')
            if (program && !program.__railFoldSynthesizing) {
              var callHolder = program.closest('[data-chat-call-id]')
              var callId = callHolder ? callHolder.getAttribute('data-chat-call-id') : null
              if (callId) {
                var manual = root.__railFoldManualPrograms || (root.__railFoldManualPrograms = new Set())
                manual.add(callId)
              }
            }
            return
          }
          var segToggle = target && target.closest
            ? target.closest('[data-rail-fold-seg-toggle]')
            : null
          if (segToggle && root.contains(segToggle)) {
            event.preventDefault()
            event.stopPropagation()
            var segRow = segToggle.closest('[data-rail-fold-seg-row]')
            var info = segRow ? segRow.__railFoldSeg : undefined
            if (!info) return
            var openSegments = root.__railFoldOpenSegments || (root.__railFoldOpenSegments = new Set())
            var segExpanded = !openSegments.has(info.key)
            if (segExpanded) openSegments.add(info.key)
            else openSegments.delete(info.key)
            syncSegmentToggle(info.toggle, info.items, segExpanded)
            return
          }
          var button = target && target.closest
            ? target.closest('button[data-turn-process]')
            : null
          if (!button || !root.contains(button)) return
          if (!button.__railFoldSynthesizing) {
            var clickedTurn = button.getAttribute('data-turn-process')
            if (clickedTurn) {
              var manualTurns = root.__railFoldManualTurns || (root.__railFoldManualTurns = new Set())
              manualTurns.add(clickedTurn)
            }
          }
          if (!button.hasAttribute('data-rail-fold-turn-managed')) return
          event.preventDefault()
          event.stopPropagation()
          var turn = button.getAttribute('data-turn-process')
          var openTurns = root.__railFoldOpenTurns || (root.__railFoldOpenTurns = new Set())
          var expanded = !openTurns.has(turn)
          if (expanded) openTurns.add(turn)
          else openTurns.delete(turn)
          var segments = collectTurnHumanSegments(root, turn)
          var label = button.querySelector('[data-rail-fold-turn-label]')
          var labelText = label ? (label.getAttribute('data-rail-fold-turn-label') || '') : ''
          var items = segments.length > 0 && /^(?:Stopped|Failed)/.test(labelText)
            ? segments[0].items
            : root.querySelectorAll('[data-chat-group-key][data-chat-turn="' + escapeAttr(turn) + '"]')
          syncManagedTurn(items, button, expanded)
        }
        root.addEventListener('click', handler, true)
        root.__railFoldClick = handler
      }

      function collapseAutoExpandedPrograms(groups, root) {
        var autoExpanded = root.__railFoldAutoExpandedPrograms
        if (!autoExpanded || autoExpanded.size === 0) return
        var manual = root.__railFoldManualPrograms
        var autoCollapsed = root.__railFoldAutoCollapsedPrograms || (root.__railFoldAutoCollapsedPrograms = new Set())
        for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
          var programs = groups[groupIndex].querySelectorAll('[data-program-call]')
          for (var programIndex = 0; programIndex < programs.length; programIndex += 1) {
            var program = programs[programIndex]
            var state = program.getAttribute('data-state')
            if (state === 'running' || state === 'preparing') continue
            var callHolder = program.closest('[data-chat-call-id]')
            var callId = callHolder ? callHolder.getAttribute('data-chat-call-id') : null
            if (!callId || !autoExpanded.has(callId) || autoCollapsed.has(callId)) continue
            if (manual && manual.has(callId)) continue
            var row = program.querySelector('[data-disclosure-row]')
            if (!row || !row.hasAttribute('data-expandable') || row.getAttribute('aria-expanded') !== 'true') continue
            autoCollapsed.add(callId)
            clickProgramRowSafely(program, row)
          }
        }
      }

      function syncLiveProgramFolds(root) {
        var nodes = root.querySelectorAll(
          '[data-chat-flow-kind="tool-call"], [data-chat-group-part="response"][data-rail-fold-has-reply],'
          + ' [data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="question-reply"]'
        )
        var byTurn = Object.create(null)
        var turns = []
        for (var i = 0; i < nodes.length; i += 1) {
          var node = nodes[i]
          if (node.getAttribute('data-chat-flow-kind') === 'tool-call' && node.closest('[data-subcalls]')) continue
          var turn = chatTurnOf(node)
          if (!turn) continue
          if (!byTurn[turn]) {
            byTurn[turn] = []
            turns.push(turn)
          }
          byTurn[turn].push(node)
        }

        var manual = root.__railFoldManualPrograms
        var autoExpanded = root.__railFoldAutoExpandedPrograms || (root.__railFoldAutoExpandedPrograms = new Set())
        var autoCollapsed = root.__railFoldAutoCollapsedPrograms || (root.__railFoldAutoCollapsedPrograms = new Set())
        var now = Date.now()
        var minDelay = Infinity

        for (var turnIdx = 0; turnIdx < turns.length; turnIdx += 1) {
          var t = turns[turnIdx]
          var list = byTurn[t]
          var turnClosed = turnClosedTitle(root, t) !== null
          var seenCollapseTrigger = false
          for (var idx = list.length - 1; idx >= 0; idx -= 1) {
            var item = list[idx]
            if (item.getAttribute('data-chat-flow-kind') !== 'tool-call') {
              seenCollapseTrigger = true
              continue
            }
            var triggerAfter = seenCollapseTrigger
            seenCollapseTrigger = true
            var program = item.querySelector('[data-program-call]')
            if (!program) continue
            var row = program.querySelector('[data-disclosure-row]')
            if (!row || !row.hasAttribute('data-expandable')) continue
            var callHolder = program.closest('[data-chat-call-id]')
            var callId = callHolder ? callHolder.getAttribute('data-chat-call-id') : null
            if (!callId || (manual && manual.has(callId))) continue
            var state = program.getAttribute('data-state')
            if (state === 'running') {
              program.__railFoldSettledAt = undefined
              autoExpanded.add(callId)
              if (row.getAttribute('aria-expanded') !== 'true') {
                clickProgramRowSafely(program, row)
              }
              continue
            }
            if (state === 'preparing') continue
            if (!program.__railFoldSettledAt) program.__railFoldSettledAt = now
            if (!turnClosed && !triggerAfter) continue
            if (autoCollapsed.has(callId)) continue
            if (row.getAttribute('aria-expanded') !== 'true') continue
            var elapsed = now - program.__railFoldSettledAt
            if (!turnClosed && elapsed < CODEMODE_SETTLE_GRACE_MS) {
              var wait = CODEMODE_SETTLE_GRACE_MS - elapsed + 20
              if (wait < minDelay) minDelay = wait
              continue
            }
            autoCollapsed.add(callId)
            clickProgramRowSafely(program, row)
          }
        }
        if (isFinite(minDelay) && typeof root.__railFoldSchedule === 'function') {
          if (root.__railFoldCollapseTimer) clearTimeout(root.__railFoldCollapseTimer)
          root.__railFoldCollapseTimer = setTimeout(function () {
            root.__railFoldCollapseTimer = 0
            if (root.isConnected && typeof root.__railFoldSchedule === 'function') {
              root.__railFoldSchedule()
            }
          }, minDelay)
        }
      }

      function enhanceTurnProcess(wrapper, root) {
        var button = wrapper.querySelector('button[data-turn-process]')
        if (!button) return
        var label = button.querySelector('span')
        if (!label) return
        var raw = label.textContent
        var text = englishTurnProcessText(raw)
        if (text && label.getAttribute('data-rail-fold-turn-label') !== text) {
          label.setAttribute('data-rail-fold-turn-label', text)
        }
        var managed = button.hasAttribute('data-rail-fold-turn-managed')
        if (!/^(?:Thought|Stopped|Failed)/.test(text)) {
          if (!managed) return
          restoreOriginalTurnAttrs(button)
          button.removeAttribute('data-rail-fold-turn-managed')
          button.removeAttribute('data-rail-fold-turn-open')
          return
        }
        var turn = button.getAttribute('data-turn-process')
        if (!turn) return
        var groups = root.querySelectorAll('[data-chat-group-key][data-chat-turn="' + escapeAttr(turn) + '"]')
        var segments = collectTurnHumanSegments(root, turn)
        if (groups.length === 0 && segments.length === 0) return
        collapseAutoExpandedPrograms(groups, root)
        if (segments.length > 1 && /^(?:Thought|Stopped|Failed)/.test(text)) {
          // Multi-segment (mid-turn steered) Turns show one fold bar per human segment;
          // hide the redundant top native button inside segment 0.
          wrapper.setAttribute('data-rail-fold-hidden', '')
          if (managed) {
            restoreOriginalTurnAttrs(button)
            button.removeAttribute('data-rail-fold-turn-managed')
            button.removeAttribute('data-rail-fold-turn-open')
          }
          return
        }
        wrapper.removeAttribute('data-rail-fold-hidden')
        var isStoppedOrFailed = /^(?:Stopped|Failed)/.test(text)
        var managedItems = isStoppedOrFailed && segments.length > 0 ? segments[0].items : groups
        if (managed || button.hasAttribute('disabled')) {
          captureOriginalTurnAttrs(button)
          if (!managed) button.setAttribute('data-rail-fold-turn-managed', '')
          if (button.hasAttribute('disabled')) button.removeAttribute('disabled')
          bindTurnFoldToggle(root)
          var openTurns = root.__railFoldOpenTurns
          syncManagedTurn(managedItems, button, openTurns !== undefined && openTurns.has(turn))
        } else {
          var manualTurns = root.__railFoldManualTurns
          if (manualTurns && manualTurns.has(turn)) return
          if (!button.hasAttribute('data-open') && button.getAttribute('aria-expanded') !== 'true') return
          var previousFocus = document.activeElement
          var focusInsideGroups = false
          for (var groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
            if (previousFocus && groups[groupIndex].contains(previousFocus)) {
              focusInsideGroups = true
              break
            }
          }
          if (focusInsideGroups && typeof button.focus === 'function') {
            button.focus({ preventScroll: true })
          }
          try {
            button.__railFoldSynthesizing = true
            button.click()
          } finally {
            button.__railFoldSynthesizing = false
          }
          if (!focusInsideGroups && previousFocus && previousFocus.isConnected && typeof previousFocus.focus === 'function') {
            previousFocus.focus({ preventScroll: true })
          }
        }
      }

      function syncTurnResponses(root) {
        var items = root.querySelectorAll(
          '[data-chat-group-part="response"][data-rail-fold-has-reply], [data-chat-group-key], [data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="question-reply"]'
        )
        var byTurn = Object.create(null)
        var turns = []
        for (var index = 0; index < items.length; index += 1) {
          var item = items[index]
          var nested = false
          for (var parent = item.parentElement; parent && parent !== root; parent = parent.parentElement) {
            if (parent.hasAttribute('data-chat-group-key')) {
              nested = true
              break
            }
          }
          if (nested) continue
          var turn = chatTurnOf(item)
          if (!turn) continue
          if (!byTurn[turn]) {
            byTurn[turn] = []
            turns.push(turn)
          }
          byTurn[turn].push(item)
        }
        for (var turnIndex = 0; turnIndex < turns.length; turnIndex += 1) {
          var list = byTurn[turns[turnIndex]]
          var subRounds = [[]]
          for (var itemIndex = 0; itemIndex < list.length; itemIndex += 1) {
            var node = list[itemIndex]
            var kind = node.getAttribute('data-chat-flow-kind')
            if (kind === 'user' || kind === 'steering' || kind === 'question-reply') {
              subRounds.push([])
            } else {
              subRounds[subRounds.length - 1].push(node)
            }
          }
          for (var subIndex = 0; subIndex < subRounds.length; subIndex += 1) {
            var sub = subRounds[subIndex]
            var lastGroup = -1
            var lastReply = -1
            for (var i = 0; i < sub.length; i += 1) {
              if (sub[i].hasAttribute('data-chat-group-key')) lastGroup = i
              if (sub[i].hasAttribute('data-rail-fold-has-reply')) lastReply = i
            }
            for (var j = 0; j < sub.length; j += 1) {
              var el = sub[j]
              if (!el.hasAttribute('data-rail-fold-has-reply')) continue
              if (j < lastGroup || j < lastReply) {
                el.setAttribute('data-rail-fold-intermediate', '')
                el.removeAttribute('data-rail-fold-avatar')
              } else {
                el.setAttribute('data-rail-fold-avatar', '')
                el.removeAttribute('data-rail-fold-intermediate')
              }
            }
          }
        }
      }

      function syncAllTurnProcesses(root) {
        var buttons = root.querySelectorAll('button[data-turn-process]')
        for (var index = 0; index < buttons.length; index += 1) {
          var wrapper = buttons[index].closest('[data-chat-node-key]')
          if (wrapper) enhanceTurnProcess(wrapper, root)
        }
      }

      function enhanceSession(root, nodes) {
        var fresh = !root.hasAttribute('data-rail-fold-root')
        if (fresh) root.setAttribute('data-rail-fold-root', '')
        bindTurnFoldToggle(root)
        var wrappers = root.querySelectorAll('[data-chat-node-key]')
        for (var index = 0; index < wrappers.length; index += 1) {
          var wrapper = wrappers[index]
          var key = wrapper.getAttribute('data-chat-node-key')
          if (!key) continue
          var node = nodes.get(key)
          if (!node) continue
          if (!fresh && wrapper.__railFoldNode === node) continue
          wrapper.__railFoldNode = node
          if (node.kind === 'assistant-step') enhanceAssistantNode(wrapper, node)
          else if (node.kind === 'tool-call') enhanceToolNode(wrapper, root)
        }
        syncTurnResponses(root)
        syncAllTurnSegments(root)
        syncAllTurnProcesses(root)
        syncAllTurnStats(root)
        syncLiveProgramFolds(root)
      }

      function removeSessionDom(sessionId) {
        var flow = findChatFlow(sessionId)
        if (!flow) {
          var containers = document.querySelectorAll('[data-conversation-session]')
          for (var index = 0; index < containers.length; index += 1) {
            if (containers[index].getAttribute('data-conversation-session') === sessionId) {
              flow = containers[index]
              break
            }
          }
        }
        if (!flow) return
        if (flow.__railFoldClick) {
          flow.removeEventListener('click', flow.__railFoldClick, true)
          flow.__railFoldClick = undefined
        }
        if (flow.__railFoldCollapseTimer) {
          clearTimeout(flow.__railFoldCollapseTimer)
          flow.__railFoldCollapseTimer = 0
        }
        flow.__railFoldSchedule = undefined
        flow.__railFoldOpenTurns = undefined
        flow.__railFoldManualTurns = undefined
        flow.__railFoldOpenSegments = undefined
        flow.__railFoldManualPrograms = undefined
        flow.__railFoldAutoExpandedPrograms = undefined
        flow.__railFoldAutoCollapsedPrograms = undefined
        var segRows = flow.querySelectorAll('[data-rail-fold-seg-row]')
        for (var segRowIndex = 0; segRowIndex < segRows.length; segRowIndex += 1) {
          segRows[segRowIndex].__railFoldSeg = undefined
          segRows[segRowIndex].remove()
        }
        var managed = flow.querySelectorAll('button[data-rail-fold-turn-managed]')
        for (var managedIndex = 0; managedIndex < managed.length; managedIndex += 1) {
          restoreOriginalTurnAttrs(managed[managedIndex])
          managed[managedIndex].removeAttribute('data-rail-fold-turn-managed')
          managed[managedIndex].removeAttribute('data-rail-fold-turn-open')
        }
        var collapsedGroups = flow.querySelectorAll('[data-rail-fold-group-collapsed]')
        for (var groupIndex = 0; groupIndex < collapsedGroups.length; groupIndex += 1) {
          collapsedGroups[groupIndex].removeAttribute('data-rail-fold-group-collapsed')
        }
        var waves = flow.querySelectorAll('.dsh-rail-fold-wave')
        for (var waveIndex = 0; waveIndex < waves.length; waveIndex += 1) waves[waveIndex].remove()
        var previews = flow.querySelectorAll('.' + THINK_PREVIEW_CLASS)
        for (var previewIndex = 0; previewIndex < previews.length; previewIndex += 1) previews[previewIndex].remove()
        var statsNodes = flow.querySelectorAll('[data-rail-fold-turn-stats], [data-rail-fold-call-count]')
        for (var statsIndex = 0; statsIndex < statsNodes.length; statsIndex += 1) statsNodes[statsIndex].remove()
        var statusButtons = flow.querySelectorAll('[data-rail-fold-turn-status]')
        for (var statusIndex = 0; statusIndex < statusButtons.length; statusIndex += 1) {
          statusButtons[statusIndex].removeAttribute('data-rail-fold-turn-status')
        }
        var originals = flow.querySelectorAll('[data-rail-fold-original-text]')
        for (var originalIndex = 0; originalIndex < originals.length; originalIndex += 1) {
          var originalNode = originals[originalIndex]
          var originalText = originalNode.getAttribute('data-rail-fold-original-text')
          if (originalNode.hasAttribute('data-shimmer-text')) {
            originalNode.setAttribute('data-shimmer-text', originalText)
          } else {
            originalNode.textContent = originalText
          }
          originalNode.removeAttribute('data-rail-fold-original-text')
        }
        var marked = flow.querySelectorAll(
          '[data-rail-fold-hidden], [data-rail-fold-think-title], [data-rail-fold-think-summary],'
          + ' [data-rail-fold-tool-row], [data-rail-fold-tool-title], [data-rail-fold-prog-desc], [data-rail-fold-tool-summary],'
          + ' [data-rail-fold-tool-sep], [data-rail-fold-label], [data-rail-fold-turn-label],'
          + ' [data-rail-fold-batch], [data-rail-fold-batch-row], [data-rail-fold-avatar],'
          + ' [data-rail-fold-intermediate], [data-rail-fold-has-reply]'
        )
        var attrs = [
          'data-rail-fold-hidden',
          'data-rail-fold-think-title',
          'data-rail-fold-think-summary',
          'data-rail-fold-tool-row',
          'data-rail-fold-tool-title',
          'data-rail-fold-prog-desc',
          'data-rail-fold-tool-summary',
          'data-rail-fold-tool-sep',
          'data-rail-fold-label',
          'data-rail-fold-turn-label',
          'data-rail-fold-batch',
          'data-rail-fold-batch-meta',
          'data-rail-fold-batch-row',
          'data-rail-fold-avatar',
          'data-rail-fold-intermediate',
          'data-rail-fold-has-reply',
        ]
        for (var markedIndex = 0; markedIndex < marked.length; markedIndex += 1) {
          for (var attrIndex = 0; attrIndex < attrs.length; attrIndex += 1) {
            marked[markedIndex].removeAttribute(attrs[attrIndex])
          }
        }
        var previewing = flow.querySelectorAll('.dsh-rail-fold-has-preview')
        for (var thinkIndex = 0; thinkIndex < previewing.length; thinkIndex += 1) {
          previewing[thinkIndex].classList.remove('dsh-rail-fold-has-preview')
        }
        flow.removeAttribute('data-rail-fold-root')
      }

      function RailFoldEnhancer(props) {
        var useChat = props.useChat
        var sessionId = props.sessionId
        var order = useChat(function (snapshot) { return snapshot.order })
        var nodes = useChat(function (snapshot) { return snapshot.nodes })

        React.useEffect(function () {
          if (!sessionId) return undefined
          var disposed = false
          var scheduled = 0
          var observer = null
          var observedRoot = null
          var observing = null
          var unsubscribe = []
          var observeOptions = {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['data-open', 'hidden', 'data-expanded', 'data-state', 'disabled'],
          }

          var schedule = function () {
            if (disposed || scheduled) return
            scheduled = requestAnimationFrame(function () {
              scheduled = 0
              applyNow()
            })
          }

          var invalidate = function (node) {
            var element = node && node.nodeType === 1 ? node : node ? node.parentElement : null
            if (!element || typeof element.closest !== 'function') return false
            var wrapper = element.closest('[data-chat-node-key]')
            if (!wrapper) return false
            wrapper.__railFoldNode = undefined
            return true
          }

          var onMutations = function (records) {
            if (observedRoot === null) {
              schedule()
              return
            }
            var changed = false
            for (var recordIndex = 0; recordIndex < records.length; recordIndex += 1) {
              var record = records[recordIndex]
              if (invalidate(record.target)) changed = true
              if (record.type !== 'childList') continue
              var added = record.addedNodes
              for (var addedIndex = 0; addedIndex < added.length; addedIndex += 1) {
                var node = added[addedIndex]
                if (!node || node.nodeType !== 1) continue
                if (invalidate(node)) changed = true
                var nested = node.querySelectorAll('[data-chat-node-key]')
                for (var nestedIndex = 0; nestedIndex < nested.length; nestedIndex += 1) {
                  nested[nestedIndex].__railFoldNode = undefined
                  changed = true
                }
              }
            }
            if (changed) schedule()
          }

          observer = new MutationObserver(onMutations)

          var attachRoot = function (root) {
            var target = root || document.body
            if (observing === target) return
            if (observer) observer.disconnect()
            observedRoot = root
            observing = target
            if (!observer) return
            observer.observe(root || document.body, root ? observeOptions : { subtree: true, childList: true })
          }

          var applyNow = function () {
            if (disposed) return
            var root = observedRoot || findChatFlow(sessionId)
            if (!root) return
            root.__railFoldSchedule = schedule
            attachRoot(root)
            if (observer) observer.disconnect()
            enhanceSession(root, nodes)
            if (observer) observer.observe(root, observeOptions)
          }

          var invalidateKey = function (key) {
            var root = observedRoot || findChatFlow(sessionId)
            if (!root) return
            var escaped = String(key).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
            var wrappers = root.querySelectorAll('[data-chat-node-key="' + escaped + '"]')
            for (var wrapperIndex = 0; wrapperIndex < wrappers.length; wrapperIndex += 1) {
              wrappers[wrapperIndex].__railFoldNode = undefined
            }
          }

          attachRoot(findChatFlow(sessionId))
          for (var index = 0; index < order.length; index += 1) {
            var source = nodes.source(order[index])
            if (!source || typeof source.subscribe !== 'function') continue
            unsubscribe.push((function (key, nodeSource) {
              return nodeSource.subscribe(function () {
                invalidateKey(key)
                schedule()
              })
            })(order[index], source))
          }
          applyNow()

          return function () {
            disposed = true
            if (scheduled) cancelAnimationFrame(scheduled)
            if (observedRoot && observedRoot.__railFoldCollapseTimer) {
              clearTimeout(observedRoot.__railFoldCollapseTimer)
              observedRoot.__railFoldCollapseTimer = 0
            }
            if (observer) observer.disconnect()
            for (var index = 0; index < unsubscribe.length; index += 1) unsubscribe[index]()
          }
        }, [order, nodes, sessionId])

        React.useEffect(function () {
          return function () {
            if (sessionId) removeSessionDom(sessionId)
          }
        }, [sessionId])

        return null
      }

      var inject = ['slots']

      function apply(ctx) {
        ctx.effect(function () {
          var style = document.createElement('style')
          style.setAttribute('data-rail-fold-style', '')
          style.textContent = CSS
          document.head.appendChild(style)
          return function () {
            style.remove()
          }
        }, 'rail-fold: transcript styles')

        ctx.slots.inject('conversation.composer.dock', function () {
          return ctx.slots.register({
            name: 'conversation.composer.dock',
            id: 'rail-fold-enhancer',
            order: 1000,
          }, RailFoldEnhancer)
        })
      }

      exports.apply = apply
      exports.inject = inject
      return module.exports
    },
    meta: function () {
      return { stylesheets: {} }
    },
  })
})()
