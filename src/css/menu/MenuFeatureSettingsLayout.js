// Structural rules only (grid, spacing, sizing) for each extension setting group.
// Colours, borders and type live in MenuFeatureSettingsStyles.js.
export function buildMenuSettingsLayoutCss({ className }) {
  return `
html.${className} app-settings .blobio-config-manager-group {
  display: grid;
  grid-column: 1 / -1;
  gap: 8px;
  min-width: 0;
  padding: 0 !important;
}

html.${className} app-settings .blobio-watermark-controls {
  display: grid;
  gap: 10px;
  min-width: 0;
}

html.${className} app-settings .blobio-watermark-controls[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-watermark-preview {
  display: grid;
  place-items: center;
  padding: 10px;
  text-align: center;
  overflow-wrap: anywhere;
  font-size: 10.56px;
}

html.${className} app-settings .blobio-clan-text-main-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-clan-text-checkbox-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-clan-text-checkbox-row input {
  width: 15px !important;
  height: 15px !important;
  margin: 0;
}

html.${className} app-settings .blobio-config-manager-main-row {
  grid-template-columns: minmax(0, 1fr) 34px;
}

html.${className} app-settings .blobio-config-manager-menu {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

html.${className} app-settings .blobio-config-manager-action {
  min-width: 0;
  padding: 10px 6px;
  font-size: 12px;
}

html.${className} app-settings .blobio-config-manager-status {
  grid-column: 1 / -1;
  font-size: 12px;
}

html.${className} app-settings .blobio-config-manager-menu input[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-friend-minimap-controls {
  display: grid;
  gap: 10px;
  padding-top: 3px;
}

html.${className} app-settings .blobio-jelly-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-jelly-option-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

html.${className} app-settings .blobio-jelly-option-row input {
  width: 16px !important;
  height: 16px !important;
  margin: 0 !important;
}

html.${className} app-settings .blobio-cell-mass-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-cell-mass-section-title {
  display: grid;
  grid-template-columns: minmax(16px, 1fr) auto minmax(16px, 1fr);
  align-items: center;
  gap: 8px;
  margin-top: 5px;
  padding: 4px 0;
  font-size: 14px;
  line-height: 1.2;
  text-align: center;
}

html.${className} app-settings .blobio-cell-mass-checkbox-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-mass-checkbox-row input {
  width: 16px !important;
  height: 16px !important;
  margin: 0 !important;
}

html.${className} app-settings .blobio-cell-mass-slider-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(110px, 1.2fr) 54px;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-mass-slider-input {
  width: 100%;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
}

html.${className} app-settings .blobio-cell-mass-slider-value {
  text-align: right;
}

html.${className} app-settings .blobio-fps-saver-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-fps-saver-section-title {
  display: grid;
  grid-template-columns: minmax(16px, 1fr) auto minmax(16px, 1fr);
  align-items: center;
  gap: 8px;
  margin-top: 5px;
  padding: 4px 0;
  font-size: 14px;
  line-height: 1.2;
  text-align: center;
}

html.${className} app-settings .blobio-fps-saver-checkbox-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-fps-saver-checkbox-row input {
  width: 16px !important;
  height: 16px !important;
  margin: 0 !important;
}

html.${className} app-settings .blobio-fps-saver-slider-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(110px, 1.2fr) 54px;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-fps-saver-slider-input {
  width: 100%;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
}

html.${className} app-settings .blobio-fps-saver-slider-value {
  text-align: right;
}

html.${className} app-settings .blobio-virus-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-virus-preview {
  position: relative;
  width: 100%;
  min-height: 188px;
  overflow: hidden;
}

html.${className} app-settings .blobio-virus-preview-canvas {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 156px;
  height: 156px;
}

html.${className} app-settings .blobio-virus-preview-canvas[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-virus-section {
  display: grid;
  gap: 10px;
  min-width: 0;
  padding: 9px;
}

html.${className} app-settings .blobio-virus-section[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-virus-section-title {
  font-size: 12px;
}

html.${className} app-settings .blobio-virus-controls {
  display: grid;
  grid-template-columns: minmax(84px, 0.7fr) minmax(150px, 1.3fr);
  gap: 10px;
}

html.${className} app-settings .blobio-virus-control {
  display: grid;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-virus-color-control {
  grid-template-columns: auto 42px;
}

html.${className} app-settings .blobio-virus-color-wheel {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
}

html.${className} app-settings .blobio-virus-color-swatch {
  width: 17px;
  height: 17px;
}

html.${className} app-settings .blobio-virus-color-input {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
}

html.${className} app-settings .blobio-virus-alpha-control {
  grid-template-columns: auto minmax(70px, 1fr) 36px;
}

html.${className} app-settings .blobio-virus-alpha-input {
  width: 100%;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
}

html.${className} app-settings .blobio-virus-alpha-value {
  text-align: right;
}

html.${className} app-settings .blobio-virus-mask-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

html.${className} app-settings .blobio-virus-mask-button {
  display: grid;
  place-items: center;
  min-width: 0;
  height: 66px;
  padding: 5px;
}

html.${className} app-settings .blobio-virus-mask-button img {
  display: block;
  width: 54px;
  height: 54px;
  max-width: 100%;
  object-fit: contain;
}

html.${className} app-settings .blobio-virus-rotate-row {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 8px;
  font-size: 12px;
}

html.${className} app-settings .blobio-virus-rotate-row[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-virus-rotate-input {
  width: 16px !important;
  height: 16px !important;
}

html.${className} app-settings .blobio-cell-ring-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-cell-ring-section {
  display: grid;
  gap: 8px;
  min-width: 0;
}

html.${className} app-settings .blobio-cell-ring-section-title {
  display: grid;
  grid-template-columns: minmax(16px, 1fr) auto minmax(16px, 1fr);
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 12px;
  line-height: 1.2;
  text-align: center;
}

html.${className} app-settings .blobio-cell-ring-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-ring-checkbox-row input {
  width: 16px !important;
  height: 16px !important;
}

html.${className} app-settings .blobio-cell-ring-preview-layout {
  display: grid;
  grid-template-columns: minmax(132px, 160px) minmax(150px, 220px);
  align-items: center;
  justify-content: center;
  justify-items: center;
  gap: 12px;
  min-width: 0;
}

html.${className} app-settings .blobio-cell-ring-preview-circle {
  position: relative;
  display: grid;
  place-items: center;
  width: 132px;
  aspect-ratio: 1;
  overflow: visible;
  justify-self: center;
}

html.${className} app-settings .blobio-cell-ring-preview-name {
  max-width: 112px;
  font-size: 18px;
  text-align: center;
  line-height: 1;
  overflow-wrap: anywhere;
}

html.${className} app-settings .blobio-cell-ring-name-style-label {
  display: grid;
  gap: 6px;
  width: 100%;
  max-width: 220px;
  min-width: 0;
  justify-self: start;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-ring-name-style-select {
  width: min(220px, 100%);
  min-width: 0;
  min-height: 29px;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-ring-control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-cell-ring-outline-color-control[hidden] {
  display: none;
}

html.${className} app-settings .blobio-cell-ring-solid-panel {
  display: grid;
  gap: 8px;
  padding: 8px;
  overflow: hidden;
}

html.${className} app-settings .blobio-cell-ring-solid-panel[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-cell-ring-mode-button {
  position: relative;
  display: grid;
  align-items: center;
  width: 156px;
  height: 30px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 0;
  overflow: hidden;
}

html.${className} app-settings .blobio-cell-ring-mode-text {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 100%;
  padding: 0 6px;
  font-size: 11px;
  line-height: 1;
  text-align: center;
}

html.${className} app-settings .blobio-cell-ring-color-wheel {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
}

html.${className} app-settings .blobio-cell-ring-color-swatch {
  width: 17px;
  height: 17px;
}

html.${className} app-settings .blobio-cell-ring-color-input {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
}

html.${className} app-settings .blobio-cell-ring-range-row {
  grid-template-columns: auto minmax(0, 1fr) 42px;
}

html.${className} app-settings .blobio-cell-ring-cell-alpha-input {
  width: 100%;
  min-width: 0;
}

html.${className} app-settings .blobio-cell-ring-alpha-value {
  text-align: right;
  font-size: 11px;
}

html.${className} app-settings .blobio-background-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-background-preview {
  min-height: 54px;
}

html.${className} app-settings .blobio-background-mode-row {
  display: grid;
  grid-template-columns: auto 112px;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

html.${className} app-settings .blobio-background-mode-button {
  position: relative;
  height: 30px;
  overflow: hidden;
}

html.${className} app-settings .blobio-background-mode-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

html.${className} app-settings .blobio-virus-mode-button .blobio-virus-mode-text {
  inset: 0 auto 0 auto !important;
  width: 50% !important;
}

html.${className} app-settings .blobio-virus-mode-text.is-png {
  left: 0 !important;
  right: auto !important;
}

html.${className} app-settings .blobio-virus-mode-text.is-shader {
  left: 50% !important;
  right: auto !important;
}

html.${className} app-settings .blobio-background-gradient-section {
  display: grid;
  gap: 10px;
}

html.${className} app-settings .blobio-background-gradient-section[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-background-section-title {
  font-size: 12px;
}

html.${className} app-settings .blobio-background-color-row {
  display: grid;
  grid-template-columns: minmax(90px, 0.8fr) minmax(150px, 1.2fr);
  gap: 10px;
  min-width: 0;
}

html.${className} app-settings .blobio-background-control {
  display: grid;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-background-color-control {
  grid-template-columns: auto 42px;
}

html.${className} app-settings .blobio-background-color-wheel {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
}

html.${className} app-settings .blobio-background-color-swatch {
  width: 17px;
  height: 17px;
}

html.${className} app-settings .blobio-background-color-input {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
}

html.${className} app-settings .blobio-background-angle-row {
  grid-template-columns: auto minmax(70px, 1fr) 42px;
}

html.${className} app-settings .blobio-background-angle-row {
  display: grid;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-background-angle-input {
  width: 100%;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
}

html.${className} app-settings .blobio-background-angle-value {
  text-align: right;
}

html.${className} app-settings .blobio-virus-pellet-setting-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 34px;
  width: 100%;
}

html.${className} app-settings .blobio-virus-pellet-preview {
  display: grid;
  place-items: center;
  width: 100%;
  overflow: hidden;
}

html.${className} app-settings .blobio-virus-pellet-preview-canvas {
  display: block;
  width: 100%;
  height: auto;
  max-height: 280px;
  aspect-ratio: 7 / 5;
}

html.${className} app-settings .blobio-virus-pellet-controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  min-width: 0;
}

html.${className} app-settings .blobio-virus-pellet-target {
  display: grid;
  gap: 10px;
  min-width: 0;
  padding: 9px;
}

html.${className} app-settings .blobio-virus-pellet-target-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 112px;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

html.${className} app-settings .blobio-virus-pellet-target-title {
  min-width: 0;
  font-size: 12px;
  line-height: 1.2;
}

html.${className} app-settings .blobio-virus-pellet-target-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-virus-pellet-target-toggle input {
  width: 16px !important;
  height: 16px !important;
}

html.${className} app-settings .blobio-virus-pellet-mode-button {
  position: relative;
  height: 30px;
  overflow: hidden;
}

html.${className} app-settings .blobio-virus-pellet-mode-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

html.${className} app-settings .blobio-virus-pellet-gradient-section {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
  min-width: 0;
}

html.${className} app-settings .blobio-virus-pellet-solid-section {
  grid-template-columns: minmax(0, 1fr);
}

html.${className} app-settings .blobio-virus-pellet-gradient-section[hidden] {
  display: none !important;
}

html.${className} app-settings .blobio-virus-pellet-angle-row {
  display: grid;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-size: 12px;
}

html.${className} app-settings .blobio-virus-pellet-color-row {
  grid-template-columns: minmax(0, 1fr) 42px;
}

html.${className} app-settings .blobio-virus-pellet-angle-row {
  grid-column: 1 / -1;
  grid-template-columns: auto minmax(70px, 1fr) 42px;
}

html.${className} app-settings .blobio-virus-pellet-color-wheel {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
}

html.${className} app-settings .blobio-virus-pellet-color-swatch {
  width: 17px;
  height: 17px;
}

html.${className} app-settings .blobio-virus-pellet-color-input {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  padding: 0 !important;
}

html.${className} app-settings .blobio-virus-pellet-angle-input {
  width: 100%;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
}

html.${className} app-settings .blobio-virus-pellet-angle-value {
  text-align: right;
}

html.${className} app-settings .blobio-virus-pellet-controls {
  grid-template-columns: minmax(0, 1fr);
}
`;
}
