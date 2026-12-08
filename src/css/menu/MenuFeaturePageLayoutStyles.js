export function buildMenuPageLayoutCss({ className, hiddenClass, toolbarClass }) {
  const h = 'html.' + className;
  return `
${h} .social,
${h} .${hiddenClass} {
  display: none !important;
}

${h} footer.footer {
  display: block !important;
  min-height: 150px !important;
  visibility: hidden !important;
  pointer-events: none !important;
}

${h} footer.footer * {
  visibility: hidden !important;
  pointer-events: none !important;
}

${h} .blobio-main-menu-align-target {
  transform: translateX(-40px) !important;
  transition: transform 160ms var(--blobio-ease);
}

${h} .aside.aside-2 {
  max-width: 260px !important;
  padding: 8px !important;
  font-family: var(--blobio-font) !important;
  font-size: 12px !important;
  line-height: 1.35 !important;
  color: var(--blobio-fg-muted) !important;
}

${h} .aside.aside-2 h1,
${h} .aside.aside-2 h2,
${h} .aside.aside-2 h3,
${h} .aside.aside-2 h4 {
  margin: 0 0 6px !important;
  color: var(--blobio-fg) !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  line-height: 1.2 !important;
}

${h} .history-wrapper {
  max-height: 158px !important;
  overflow: auto !important;
  padding: 8px !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-card) !important;
}

${h} img.inputs-background-img {
  display: none !important;
}

/* controls */
${h} .inputs-container input,
${h} .inputs-container .choose-skin-btn,
${h} .inputs-container button,
${h} #game-wrapper .custom-select,
${h} .progress-bar,
${h} .progress-bar-title {
  box-sizing: border-box !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background-color: var(--blobio-card) !important;
  background-image: none !important;
  box-shadow: none !important;
  color: var(--blobio-fg) !important;
  fill: currentColor !important;
  font-family: var(--blobio-font) !important;
  font-weight: 500 !important;
  text-shadow: none !important;
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease) !important;
}

${h} .inputs-container input:hover,
${h} .inputs-container .choose-skin-btn:hover,
${h} .inputs-container button:hover,
${h} #game-wrapper .custom-select:hover {
  border-color: var(--blobio-border-strong) !important;
  background-color: var(--blobio-muted) !important;
}

${h} .inputs-container input:focus-visible,
${h} .inputs-container button:focus-visible,
${h} #game-wrapper .custom-select:focus-within {
  outline: 2px solid var(--blobio-ring) !important;
  outline-offset: 2px !important;
}

/* primary action */
${h} .inputs-container a[href^="javascript"] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  box-sizing: border-box !important;
  border: 1px solid var(--blobio-primary) !important;
  border-radius: var(--blobio-radius) !important;
  background-color: var(--blobio-primary) !important;
  background-image: none !important;
  color: var(--blobio-primary-fg) !important;
  font-family: var(--blobio-font) !important;
  font-weight: 600 !important;
  text-decoration: none !important;
  text-shadow: none !important;
  box-shadow: none !important;
  transition: background-color 140ms var(--blobio-ease) !important;
}

${h} .inputs-container a[href^="javascript"]:hover {
  background-color: #e4e4e7 !important;
}

${h} #game-wrapper .custom-select-display,
${h} #game-wrapper .custom-select-option {
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-weight: 500 !important;
  text-shadow: none !important;
}

${h} #game-wrapper .custom-select-display {
  background: transparent !important;
}

${h} #game-wrapper .custom-select {
  position: relative !important;
}

${h} #game-wrapper .blobio-menu-layered-select {
  z-index: 6 !important;
}

${h} app-settings .blobio-menu-layered-select,
${h} app-skins .blobio-menu-layered-select,
${h} app-profile .blobio-menu-layered-select,
${h} app-shop .blobio-menu-layered-select {
  z-index: auto !important;
}

${h} .progress-bar-title {
  background: transparent !important;
  border-color: transparent !important;
}

${h} #game-wrapper .custom-select-options {
  position: absolute !important;
  overflow: hidden !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-popover) !important;
  box-shadow: var(--blobio-shadow) !important;
}

${h} #game-wrapper .custom-select-option {
  background: transparent !important;
}

${h} #game-wrapper .blobio-menu-layered-select .custom-select-options {
  z-index: 7 !important;
}

${h} #game-wrapper .custom-select-option.selected,
${h} #game-wrapper .custom-select-option:hover {
  background: var(--blobio-accent) !important;
}

${h} #ip-container {
  position: relative !important;
  z-index: 5 !important;
}

${h} app-settings,
${h} app-skins,
${h} app-shop,
${h} .modal,
${h} .popup,
${h} .dialog,
${h} .cdk-overlay-container {
  position: relative !important;
  z-index: 900 !important;
}

${h} app-settings *,
${h} app-skins *,
${h} app-profile *,
${h} app-shop * {
  isolation: auto;
}

${h} app-settings .custom-select-options,
${h} app-skins .custom-select-options,
${h} app-profile .custom-select-options,
${h} app-shop .custom-select-options {
  z-index: 901 !important;
}

/* profile modal */
${h} #profile-modal {
  z-index: 900 !important;
  box-sizing: border-box !important;
  overflow: visible !important;
  border: 1px solid var(--blobio-border) !important;
  outline: 0 !important;
  border-radius: var(--blobio-radius-lg) !important;
  background: var(--blobio-bg) !important;
  box-shadow: var(--blobio-shadow) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
}

${h} #profile-modal app-profile {
  display: flex !important;
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: min(700px, calc(100vw - 32px)) !important;
  border: 0 !important;
  outline: 0 !important;
  border-radius: inherit !important;
  background: transparent !important;
  box-shadow: none !important;
}

${h} #profile-modal .profile-records {
  flex: 1 1 390px !important;
  min-width: 390px !important;
  box-sizing: border-box !important;
}

${h} #profile-modal .profile-records-title,
${h} #profile-modal .profile-records-list,
${h} #profile-modal .profile-records-list table {
  width: 100% !important;
  box-sizing: border-box !important;
}

${h} #profile-modal .profile-records-title-userid,
${h} #profile-modal .profile-records-title-text,
${h} #profile-modal .profile-records-list th,
${h} #profile-modal .profile-records-list td {
  white-space: nowrap !important;
}

${h} #profile-modal .profile-records-list table {
  table-layout: auto !important;
  border-collapse: collapse !important;
}

${h} #profile-modal .profile-records-list th:first-child,
${h} #profile-modal .profile-records-list td:first-child {
  width: 48% !important;
  text-align: left !important;
}

${h} #profile-modal .profile-records-list .rtd {
  min-width: 92px !important;
  text-align: right !important;
}

@media (max-width: 740px) {
  ${h} #profile-modal app-profile {
    min-width: calc(100vw - 20px) !important;
  }

  ${h} #profile-modal .profile-records {
    min-width: 0 !important;
  }
}

${h} #ip-container table {
  padding: 2px 8px !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-card) !important;
  box-shadow: none !important;
}

${h} #ip-container td {
  color: var(--blobio-fg-muted) !important;
  font-family: var(--blobio-font) !important;
  font-weight: 500 !important;
  text-shadow: none !important;
}

${h} #custom-host-input {
  height: 24px !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-bg) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-mono) !important;
  font-weight: 500 !important;
  text-align: center !important;
  text-shadow: none !important;
  box-shadow: none !important;
}

/* username: plain text, subtle wave */
${h} .fleft.username {
  position: relative !important;
  color: transparent !important;
  text-shadow: none !important;
  white-space: nowrap !important;
}

${h} .fleft.username .blobio-username-animated {
  position: absolute;
  top: 0;
  left: 0;
  display: inline-flex;
  color: var(--blobio-fg);
  font-family: var(--blobio-font);
  font-weight: 600;
  line-height: inherit;
  white-space: nowrap;
  pointer-events: none;
}

${h} .fleft.username .blobio-username-animated .blobio-username-letter {
  display: inline-block;
  color: var(--blobio-fg);
  transform-origin: center bottom;
  animation-name: blobio-username-letter-wave, blobio-username-all-glow;
  animation-duration: var(--blobio-username-duration, 5200ms), var(--blobio-username-duration, 5200ms);
  animation-timing-function: ease-in-out, ease-in-out;
  animation-iteration-count: infinite, infinite;
  animation-delay: var(--blobio-letter-delay, 0ms), var(--blobio-username-glow-delay, 0ms);
  will-change: transform, color;
}
`;
}
