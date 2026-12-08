export function buildMenuSettingsCss({ className, hiddenClass, toolbarClass }) {
  const h = 'html.' + className;
  const s = h + ' app-settings';
  const active = s + '.blobio-extension-settings-active';
  return `
/* ---------- settings modal shell (game DOM, restyled) ---------- */
${s} {
  display: block;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
}

${s} .header {
  border: 0 !important;
  border-bottom: 1px solid var(--blobio-border) !important;
  background: var(--blobio-bg) !important;
  box-shadow: none !important;
}

${s} .header h3 {
  margin: 0;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-size: 15px !important;
  font-weight: 600 !important;
  letter-spacing: -0.01em;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
}

${s} .body {
  background: var(--blobio-bg) !important;
  box-shadow: none !important;
}

${s} .left {
  background: transparent !important;
}

${s} .left ul {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 12px 8px;
  list-style: none;
}

${s} .left li {
  height: auto !important;
  min-height: 0 !important;
  padding: 8px 12px !important;
  border: 0 !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--blobio-fg-muted) !important;
  font-family: var(--blobio-font) !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  text-align: left !important;
  text-shadow: none !important;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease);
}

${s} .left li:hover {
  background: var(--blobio-muted) !important;
  color: var(--blobio-fg) !important;
}

${s} .left li.active,
${s} .blobio-extension-settings-tab.active {
  background: var(--blobio-accent) !important;
  color: var(--blobio-fg) !important;
}

${s} .inner-container.zero-top-left-border,
${s} .right > .inner-container {
  box-sizing: border-box !important;
  border: 1px solid var(--blobio-border) !important;
  outline: 0 !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-card) !important;
  box-shadow: none !important;
}

${s} .right,
${s} .grid-container,
${s} .grid-item {
  color: var(--blobio-fg) !important;
}

${s} .title,
${s} label {
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-size: 13px;
  font-weight: 500 !important;
  text-shadow: none !important;
}

${s} input[type="text"],
${s} input[type="number"],
${s} select,
${s} textarea {
  box-sizing: border-box;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-bg) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  box-shadow: none !important;
}

${s} input:focus-visible,
${s} select:focus-visible,
${s} textarea:focus-visible {
  outline: 2px solid var(--blobio-ring) !important;
  outline-offset: 1px !important;
}

/* switch: shadcn style, same DOM (label.switch > input + span.slider) */
${s} .switch {
  position: relative;
  display: inline-block;
  flex: none;
  width: 38px !important;
  height: 22px !important;
}

${s} .switch .slider::before {
  top: 2px !important;
  left: 2px !important;
  width: 16px !important;
  height: 16px !important;
  border-radius: 50% !important;
}

${s} .switch input:checked + .slider::before {
  transform: translateX(16px) !important;
}

${s} .switch .slider {
  border: 1px solid var(--blobio-border-strong) !important;
  border-radius: 999px !important;
  background-color: var(--blobio-muted) !important;
  box-shadow: none !important;
  transition: background-color 160ms var(--blobio-ease), border-color 160ms var(--blobio-ease) !important;
}

${s} .switch .slider::before {
  background-color: var(--blobio-fg-muted) !important;
  box-shadow: none !important;
  transition: transform 160ms var(--blobio-ease), background-color 160ms var(--blobio-ease) !important;
}

${s} .switch input:checked + .slider {
  border-color: var(--blobio-primary) !important;
  background-color: var(--blobio-primary) !important;
}

${s} .switch input:checked + .slider::before {
  background-color: var(--blobio-primary-fg) !important;
}

${s} .switch input:focus-visible + .slider {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 2px;
}

/* ---------- extension tab layout ---------- */
${s} .blobio-extension-settings-panel {
  display: none;
}

${active} .body {
  align-items: stretch !important;
}

${active} .left {
  flex: 0 0 31% !important;
}

${active} .right {
  display: flex !important;
  flex: 1 1 auto !important;
  flex-direction: column !important;
  align-self: stretch !important;
  min-width: 0 !important;
  min-height: 0 !important;
}

${active} .right > .inner-container,
${active} .inner-container.zero-top-left-border {
  display: flex !important;
  flex: 0 0 auto !important;
  flex-direction: column !important;
  align-self: stretch !important;
  min-height: 0 !important;
  height: var(--blobio-extension-settings-panel-height, auto) !important;
  max-height: var(--blobio-extension-settings-panel-height, 100%) !important;
  margin-bottom: 6px !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

${active} .content-container {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  height: auto !important;
  max-height: 100% !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  scrollbar-gutter: stable;
  box-sizing: border-box !important;
  background: transparent !important;
  scrollbar-width: thin;
  scrollbar-color: var(--blobio-border-strong) transparent;
}

${active} .content-container > :not(.blobio-extension-settings-panel) {
  display: none !important;
}

${active} .inner-container,
${active} .right {
  background: var(--blobio-card) !important;
}

${s} .grid-container,
${s} .grid-item,
${s} .grid-container * {
  background-color: transparent !important;
}

${s} .switch .slider {
  background-color: var(--blobio-muted) !important;
}

${s} .switch input:checked + .slider {
  background-color: var(--blobio-primary) !important;
}

${active} .blobio-extension-settings-panel {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  box-sizing: border-box;
}

/* category tabs: segmented, shadcn Tabs */
${s} .blobio-extension-category-tabs {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 4px;
  flex: 0 0 auto;
  margin: 8px;
  padding: 4px;
  border-radius: var(--blobio-radius);
  background: var(--blobio-muted);
  box-sizing: border-box;
}

${s} .blobio-extension-category-button {
  min-width: 0;
  padding: 7px 4px;
  border: 0;
  border-radius: var(--blobio-radius-sm);
  outline: none;
  background: transparent;
  color: var(--blobio-fg-muted);
  font: inherit;
  font-family: var(--blobio-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  text-align: center;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease);
}

${s} .blobio-extension-category-button:hover {
  color: var(--blobio-fg);
}

${s} .blobio-extension-category-button:focus-visible {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 1px;
}

${s} .blobio-extension-category-button.is-active {
  background: var(--blobio-bg);
  color: var(--blobio-fg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}

${s} .blobio-extension-category-panel {
  display: none;
  align-content: start;
  flex: 1 1 auto;
  min-height: 0;
  padding: 4px 8px 12px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overflow-x: hidden;
  box-sizing: border-box;
}

${s} .blobio-extension-category-panel.is-active {
  display: grid;
  gap: 6px;
}

${active} .blobio-extension-category-panel.is-active > * {
  animation: blobio-extension-category-enter 200ms var(--blobio-ease);
}

@keyframes blobio-extension-category-enter {
  from { opacity: 0.4; }
  to { opacity: 1; }
}

${s} .blobio-extension-category-panel[hidden] {
  display: none !important;
}

@media (prefers-reduced-motion: reduce) {
  ${active} .blobio-extension-category-panel.is-active > * { animation: none; }
}

/* rows and groups */
${s} .blobio-extension-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  align-items: center;
  gap: 10px;
  grid-column: 1 / -1;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-bg);
  color: var(--blobio-fg);
  font-size: 13px;
  font-weight: 500;
  box-sizing: border-box;
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease);
}

${s} .blobio-extension-setting-row:hover {
  border-color: var(--blobio-border-strong);
  background: var(--blobio-muted);
}

${s} .blobio-extension-row-spacer {
  display: block;
  width: 32px;
  height: 32px;
}

${s} .blobio-extension-setting-group,
${s} .blobio-jelly-setting-group,
${s} .blobio-cell-mass-setting-group,
${s} .blobio-cell-ring-setting-group,
${s} .blobio-fps-saver-setting-group,
${s} .blobio-virus-setting-group,
${s} .blobio-background-setting-group,
${s} .blobio-virus-pellet-setting-group {
  grid-column: 1 / -1;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

${s} .blobio-admin-only-setting-row.is-hidden {
  display: none !important;
}

${s} .blobio-watermark-setting-group,
${s} .blobio-extension-clan-text-group,
${s} .blobio-config-manager-group {
  display: grid;
  grid-column: 1 / -1;
  gap: 6px;
  min-width: 0;
  padding: 0 !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}

${s} .blobio-extension-clan-text-group > .blobio-extension-setting-row {
  grid-column: 1 / -1;
}

${s} .blobio-watermark-controls {
  display: grid;
  gap: 10px;
  min-width: 0;
}

${s} .blobio-watermark-controls[hidden] {
  display: none !important;
}

${s} .blobio-watermark-preview {
  display: grid;
  place-items: center;
  padding: 10px;
  box-sizing: border-box;
  text-align: center;
  overflow-wrap: anywhere;
  font-size: 11px;
  font-weight: 500;
}

${s} .blobio-config-manager-main-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 34px;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
}

${s} .blobio-clan-text-main-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
  box-sizing: border-box;
}

/* disclosure button (the "+" next to a group): ghost icon button */
${s} [class*="-dropdown-button"] {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius-sm);
  outline: none;
  background: var(--blobio-card);
  color: var(--blobio-fg-muted);
  text-align: center;
  text-shadow: none;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease);
}

${s} [class*="-dropdown-button"]:hover {
  background: var(--blobio-accent);
  color: var(--blobio-fg);
}

${s} [class*="-dropdown-button"]:focus-visible {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 2px;
}

${s} [class$="-dropdown-symbol"] {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0 1px;
  color: inherit;
  font-size: 18px;
  font-weight: 500;
  line-height: 1;
  text-align: center;
  text-shadow: none;
  pointer-events: none;
}

/* expanded group body */
${s} [class*="-button-menu"],
${s} .blobio-config-manager-menu {
  display: grid;
  gap: 8px;
  width: 100%;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-bg);
  box-shadow: none;
  box-sizing: border-box;
}

${s} [class*="-button-menu"][hidden] {
  display: none !important;
}

${s} .blobio-clan-text-button-menu.is-disabled {
  opacity: 0.5;
}

${s} [class$="-section-title"],
${s} [class$="-target-title"] {
  margin: 0;
  color: var(--blobio-fg-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-align: left;
  text-transform: uppercase;
}

${s} [class$="-checkbox-row"],
${s} .blobio-jelly-option-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: var(--blobio-fg);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

${s} [class$="-checkbox-row"] input,
${s} .blobio-jelly-option-row input {
  width: 15px !important;
  height: 15px !important;
  margin: 0;
  accent-color: #fafafa;
  cursor: pointer;
}

/* sliders: thin track, white thumb */
${s} input[type="range"] {
  height: 16px;
  margin: 0;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}

${s} input[type="range"]::-webkit-slider-runnable-track {
  height: 4px;
  border: 0;
  border-radius: 999px;
  background: var(--blobio-accent);
}

${s} input[type="range"]::-webkit-slider-thumb {
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border: 1px solid var(--blobio-border-strong);
  border-radius: 50%;
  background: var(--blobio-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  -webkit-appearance: none;
}

${s} input[type="range"]::-moz-range-track {
  height: 4px;
  border: 0;
  border-radius: 999px;
  background: var(--blobio-accent);
}

${s} input[type="range"]::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 1px solid var(--blobio-border-strong);
  border-radius: 50%;
  background: var(--blobio-primary);
}

${s} input[type="range"]:focus-visible {
  outline: 2px solid var(--blobio-ring) !important;
  outline-offset: 3px !important;
}

${s} [class$="-value"] {
  color: var(--blobio-fg-muted);
  font-family: var(--blobio-mono);
  font-size: 11px;
  font-weight: 500;
  text-align: right;
}

/* solid / gradient mode toggle: segmented pill */
${s} [class*="-mode-button"] {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  width: 156px;
  height: 30px;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-muted);
  color: var(--blobio-fg-muted);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: none;
}

${s} [class*="-mode-button"]::before {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / 2);
  content: "";
  background: var(--blobio-primary) !important;
  border-radius: var(--blobio-radius-sm) !important;
  box-shadow: none !important;
  transition: transform 180ms var(--blobio-ease);
}

${s} [class*="-mode-button"].is-solid::before,
${s} [class*="-mode-button"].is-gradient::before,
${s} [class*="-mode-button"].is-shader::before {
  transform: translateX(100%);
}

${s} [class*="-mode-text"] {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  pointer-events: none;
  color: var(--blobio-fg-muted);
  text-shadow: none;
}

${s} [class*="-mode-button"].is-png [class*="-mode-text"].is-png,
${s} [class*="-mode-button"].is-sync [class*="-mode-text"].is-sync,
${s} [class*="-mode-button"].is-solid [class*="-mode-text"].is-solid,
${s} [class*="-mode-button"].is-gradient [class*="-mode-text"].is-gradient,
${s} [class*="-mode-button"].is-shader [class*="-mode-text"].is-shader,
${s} [class*="-mode-button"]:not(.is-gradient):not(.is-sync):not(.is-solid):not(.is-shader) [class*="-mode-text"].is-solid,
${s} [class*="-mode-button"]:not(.is-gradient):not(.is-sync):not(.is-solid):not(.is-shader) [class*="-mode-text"].is-png {
  color: var(--blobio-primary-fg);
}

/* colour pickers and previews */
${s} [class$="-color-wheel"],
${s} [class$="-color-swatch"] {
  border: 1px solid var(--blobio-border-strong) !important;
  border-radius: var(--blobio-radius-sm) !important;
  box-shadow: none !important;
}

${s} [class$="-color-input"] {
  box-sizing: border-box;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-bg) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-mono) !important;
  box-shadow: none !important;
}

${s} [class$="-preview"],
${s} [class$="-preview-canvas"],
${s} .blobio-cell-ring-preview-layout {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background-color: var(--blobio-bg) !important;
  box-shadow: none !important;
}

${s} .blobio-cell-ring-preview-circle {
  border: 2px solid var(--blobio-fg);
  border-radius: 50%;
  background-color: var(--blobio-muted);
  box-shadow: none;
}

${s} .blobio-cell-ring-preview-name {
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
}

${s} .blobio-cell-ring-mode-row,
${s} .blobio-cell-ring-control,
${s} [class$="-mode-row"],
${s} .blobio-cell-ring-name-style-label {
  color: var(--blobio-fg);
  font-size: 12px;
  font-weight: 500;
}

${s} [class$="-name-style-select"],
${s} .blobio-config-manager-action {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-card) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-size: 12px;
  font-weight: 500;
  text-shadow: none !important;
  box-shadow: none !important;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease);
}

${s} .blobio-config-manager-action:hover,
${s} .blobio-config-manager-action:focus-visible {
  background: var(--blobio-accent) !important;
}

${s} .blobio-config-manager-status {
  color: var(--blobio-fg-muted);
  font-size: 12px;
}

${s} .blobio-config-manager-status:empty,
${s} .blobio-config-manager-menu input[hidden] {
  display: none !important;
}

@media (max-width: 700px) {
  ${s} .blobio-virus-pellet-controls {
    grid-template-columns: minmax(0, 1fr);
  }
}

.blobio-fps-preset-row {
  display: grid;
  grid-template-columns: auto repeat(3, minmax(0, 1fr));
  align-items: center;
  gap: 6px;
  color: var(--blobio-fg-muted);
  font-size: 12px;
}

.blobio-fps-preset-row button {
  height: 30px;
}

/* cogwheel variant of the disclosure button */
${s} .blobio-has-cogwheel .blobio-extension-setting-row > button[aria-expanded] > span[class$="-dropdown-symbol"] {
  display: none;
}

${s} .blobio-has-cogwheel .blobio-extension-setting-row > button[aria-expanded] > .blobio-cogwheel-icon {
  position: absolute;
  inset: 6px;
  background: var(--blobio-cogwheel-icon) center / contain no-repeat;
  filter: brightness(0) invert(0.65);
  transition: filter 200ms var(--blobio-ease), transform 400ms var(--blobio-ease);
  pointer-events: none;
}

${s} .blobio-has-cogwheel .blobio-extension-setting-row > button[aria-expanded="true"] > .blobio-cogwheel-icon {
  filter: brightness(0) invert(1);
  transform: rotate(60deg);
}

/* ---------- tooltip ---------- */
.blobio-extension-tooltip {
  position: fixed;
  z-index: 2147483600;
  max-width: 340px;
  padding: 10px 12px;
  border: 1px solid var(--blobio-border-strong);
  border-radius: var(--blobio-radius);
  background: var(--blobio-popover);
  color: var(--blobio-fg);
  font-family: var(--blobio-font);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  box-shadow: var(--blobio-shadow);
  pointer-events: none;
}

.blobio-extension-tooltip-line + .blobio-extension-tooltip-line {
  margin-top: 4px;
}

.blobio-extension-tooltip-metric,
.blobio-extension-tooltip-metric-level {
  font-weight: 600;
}

.blobio-extension-tooltip-metric.is-gain .blobio-extension-tooltip-metric-label,
.blobio-extension-tooltip-metric-level.is-low {
  color: #4ade80;
}

.blobio-extension-tooltip-metric.is-impact .blobio-extension-tooltip-metric-label,
.blobio-extension-tooltip-metric-level.is-high,
.blobio-extension-tooltip-warning {
  color: var(--blobio-danger);
}

.blobio-extension-tooltip-metric-level.is-medium {
  color: #fbbf24;
}

.blobio-extension-tooltip-metric-range {
  margin-left: 2px;
  color: var(--blobio-fg-muted);
}

.blobio-extension-tooltip-warning {
  font-weight: 600;
}

/* ---------- watermark ---------- */
${h} .blobio-watermark {
  position: absolute;
  left: var(--blobio-watermark-left, 0px);
  top: var(--blobio-watermark-top, -6px);
  width: var(--blobio-watermark-width, 100%);
  margin: 0;
  color: var(--blobio-fg-muted);
  font-family: var(--blobio-font);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.15;
  text-align: center;
  pointer-events: none;
  white-space: nowrap;
  z-index: 3;
  transform: translateY(-100%);
}

${h} .blobio-watermark-prefix,
${h} .blobio-watermark-version {
  color: var(--blobio-fg-muted);
}

${h} .blobio-watermark-extension {
  color: var(--blobio-fg);
  font-weight: 600;
}

/* ---------- username wave ---------- */
@keyframes blobio-username-letter-wave {
  0%, 4%, 22%, 100% { transform: translateY(0); color: var(--blobio-fg); }
  10% { transform: translateY(-2px); color: #ffffff; }
}

@keyframes blobio-username-all-glow {
  0%, 100% { opacity: 1; }
}
`;
}
