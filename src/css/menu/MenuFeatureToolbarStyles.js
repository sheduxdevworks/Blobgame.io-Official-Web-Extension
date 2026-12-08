import { TASK_COMPLETED_CSS } from '../TaskCompletedStyles.js';

export function buildMenuToolbarCss({ className, hiddenClass, toolbarClass }) {
  return `
.${toolbarClass} {
  position: relative;
  display: inline-block;
  margin-left: 0;
  vertical-align: top;
}

.${toolbarClass}.is-floating {
  position: fixed;
  left: 18px;
  bottom: 82px;
  margin-left: 0;
}

.blobio-menu-buttons {
  display: inline-block;
  position: relative;
  top: 0;
  white-space: nowrap;
}

/* round game icons stay, but sit on a flat dark chip */
.blobio-menu-button {
  box-sizing: border-box !important;
  width: 44px !important;
  height: 44px !important;
  margin-right: 8px !important;
  padding: 0 !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background-color: var(--blobio-card) !important;
  background-size: 62% auto !important;
  background-position: center center !important;
  background-repeat: no-repeat !important;
  box-shadow: none !important;
  cursor: pointer;
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease) !important;
}

.blobio-menu-button:hover,
.blobio-menu-button.is-active {
  border-color: var(--blobio-border-strong) !important;
  background-color: var(--blobio-accent) !important;
}

.blobio-menu-button:focus-visible {
  outline: 2px solid var(--blobio-ring) !important;
  outline-offset: 2px !important;
}

.blobio-menu-label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

.blobio-menu-panel {
  position: absolute;
  z-index: 2147482500;
  top: calc(100% + 8px);
  left: 0;
  width: min(380px, calc(100vw - 32px));
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px) scale(0.98);
  transform-origin: top;
  transition: max-height 320ms var(--blobio-ease), opacity 200ms ease, transform 320ms var(--blobio-ease);
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius-lg);
  background: var(--blobio-bg);
  box-shadow: var(--blobio-shadow);
  color: var(--blobio-fg);
  font-family: var(--blobio-font);
}

.${toolbarClass} > .blobio-menu-panel {
  background: rgba(9, 9, 11, 0.92);
  backdrop-filter: blur(12px);
}

.blobio-menu-panel.is-open {
  max-height: min(var(--blobio-panel-height, 430px), calc(100vh - 110px));
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}

.blobio-menu-panel.is-open:not(.is-settled) {
  scrollbar-width: none;
}

.blobio-menu-panel.is-open:not(.is-settled)::-webkit-scrollbar {
  display: none;
}

.blobio-menu-panel,
.blobio-update-list {
  scrollbar-width: thin;
  scrollbar-color: var(--blobio-border-strong) transparent;
}

.blobio-menu-panel::-webkit-scrollbar,
.blobio-update-list::-webkit-scrollbar {
  width: 8px;
  background: transparent;
}

.blobio-menu-panel::-webkit-scrollbar-thumb,
.blobio-update-list::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 8px;
  background: var(--blobio-border-strong);
  background-clip: padding-box;
}

@media (prefers-reduced-motion: reduce) {
  .blobio-menu-panel {
    transition: none;
  }
}

/* panel chrome */
.blobio-panel-inner {
  padding: 16px;
}

.blobio-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.blobio-panel-title {
  margin: 0;
  color: var(--blobio-fg);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.blobio-panel-close {
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius-sm);
  background: transparent;
  color: var(--blobio-fg-muted);
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease);
}

.blobio-panel-close:hover {
  background: var(--blobio-accent);
  color: var(--blobio-fg);
}

.blobio-panel-close:focus-visible {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 2px;
}

.blobio-panel-body {
  display: grid;
  gap: 10px;
}

.blobio-panel-section {
  padding: 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
}

.blobio-panel-section-title {
  margin: 0 0 10px;
  color: var(--blobio-fg-muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
}

.blobio-video-link {
  display: block;
  padding: 8px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
  color: var(--blobio-fg);
  text-decoration: none;
  transition: border-color 140ms var(--blobio-ease);
}

.blobio-video-link:hover {
  border-color: var(--blobio-border-strong);
}

.blobio-video-thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--blobio-radius-sm);
  background: var(--blobio-muted);
}

.blobio-video-title {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.3;
}

/* updates */
.blobio-update-list {
  max-height: 318px;
  overflow: hidden;
  display: grid;
  gap: 8px;
}

#blobio-panel-updates.is-settled .blobio-update-list {
  overflow: auto;
}

@media (prefers-reduced-motion: reduce) {
  #blobio-panel-updates.is-open .blobio-update-list {
    overflow: auto;
  }
}

.blobio-update-entry {
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 10px;
  padding: 10px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
}

.blobio-update-date {
  color: var(--blobio-fg-muted);
  font-family: var(--blobio-mono);
  font-size: 11px;
  font-weight: 500;
}

.blobio-update-items {
  margin: 0;
  font-weight: 400;
  text-align: left;
  padding-left: 15px;
  color: var(--blobio-fg);
  font-size: 12px;
  line-height: 1.45;
}

/* socials */
.blobio-social-title {
  margin: 0;
  color: var(--blobio-fg);
  font-size: 15px;
  font-weight: 600;
  text-align: left;
}

.blobio-social-row {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.blobio-social-link {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease);
}

.blobio-social-link:hover {
  border-color: var(--blobio-border-strong);
  background: var(--blobio-accent);
}

.blobio-social-link img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

/* daily tasks */
#blobio-panel-daily-tasks {
  box-sizing: border-box;
  width: min(420px, calc(100vw - 32px));
}

#blobio-panel-daily-tasks.is-open {
  height: min(var(--blobio-panel-height, 430px), calc(100vh - 110px));
  overflow-y: hidden;
}

#blobio-panel-daily-tasks.is-open.is-settled {
  overflow-y: auto;
}

@media (prefers-reduced-motion: reduce) {
  #blobio-panel-daily-tasks.is-open {
    overflow-y: auto;
  }
}

.blobio-task-header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* segmented control */
.blobio-task-mode-button {
  position: relative;
  display: flex;
  align-items: center;
  width: 120px;
  height: 30px;
  padding: 3px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-muted);
  color: var(--blobio-fg-muted);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
}

.blobio-task-mode-button::before {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: 22px;
  border-radius: var(--blobio-radius-sm);
  background: var(--blobio-primary);
  transition: transform 180ms var(--blobio-ease);
  content: '';
}

.blobio-task-mode-button.is-simple::before {
  transform: translateX(100%);
}

.blobio-task-mode-button span {
  z-index: 1;
  width: 50%;
  text-align: center;
  transition: color 180ms var(--blobio-ease);
}

.blobio-task-mode-button:not(.is-simple) span:first-child,
.blobio-task-mode-button.is-simple span:last-child {
  color: var(--blobio-primary-fg);
}

.blobio-task-mode-button:focus-visible {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 2px;
}

.blobio-tasks-reset {
  margin: 0 0 6px;
  color: var(--blobio-fg-muted);
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

.blobio-task {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
}

.blobio-task.is-complete {
  border-color: var(--blobio-border-strong);
  background: var(--blobio-muted);
}

.blobio-task-top {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.blobio-task-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.blobio-task-copy {
  display: grid;
  gap: 6px;
}

.blobio-task-check {
  flex: none;
  width: 32px;
  height: 32px;
  object-fit: contain;
}

${TASK_COMPLETED_CSS}

.blobio-task-objective {
  color: var(--blobio-fg);
  font-size: 13px;
  line-height: 1.35;
}

.blobio-task-reward {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  color: var(--blobio-fg);
  font-family: var(--blobio-mono);
  font-size: 12px;
  font-weight: 500;
}

.blobio-task-reward img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.blobio-task-progress {
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--blobio-accent);
}

.blobio-task-progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--blobio-primary);
}

.blobio-task-count {
  color: var(--blobio-fg-muted);
  font-family: var(--blobio-mono);
  font-size: 11px;
  text-align: right;
}

.blobio-tasks-empty {
  padding: 20px 8px;
  font-weight: 400;
  color: var(--blobio-fg-muted);
  text-align: center;
}

/* footer dock + policy modal */
.blobio-footer-dock {
  position: fixed;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
  z-index: 20;
  visibility: visible !important;
  pointer-events: auto !important;
}

.blobio-dock-buttons {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.blobio-dock-button {
  padding: 6px 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-bg);
  color: var(--blobio-fg-muted);
  font-family: var(--blobio-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.1;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease), border-color 140ms var(--blobio-ease);
}

.blobio-dock-button:hover,
.blobio-dock-button.is-active {
  border-color: var(--blobio-border-strong);
  background: var(--blobio-accent);
  color: var(--blobio-fg);
}

.blobio-dock-button:focus-visible {
  outline: 2px solid var(--blobio-ring);
  outline-offset: 2px;
}

.blobio-footer-modal-host {
  position: fixed;
  inset: 0;
  z-index: 2147482500;
  visibility: visible !important;
  pointer-events: none;
}

.blobio-footer-modal-host .blobio-menu-panel {
  position: fixed;
  top: 50%;
  right: auto;
  bottom: auto;
  left: 50%;
  width: min(520px, calc(100vw - 32px));
  max-height: 0;
  overflow: hidden;
  transform: translate(-50%, -48%) scale(0.97);
  transform-origin: center;
}

.blobio-footer-modal-host .blobio-menu-panel.is-open {
  max-height: min(var(--blobio-panel-height, 520px), 520px, calc(100vh - 72px));
  overflow: hidden;
  transform: translate(-50%, -50%) scale(1);
}

.blobio-footer-modal-host .blobio-menu-panel.is-open.is-settled {
  overflow: auto;
}

@media (prefers-reduced-motion: reduce) {
  .blobio-footer-modal-host .blobio-menu-panel.is-open {
    overflow: auto;
  }
}

.blobio-policy-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.blobio-policy-link {
  min-height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card);
  color: var(--blobio-fg);
  font-size: 12px;
  line-height: 1.2;
  text-decoration: none;
  transition: background-color 140ms var(--blobio-ease);
}

.blobio-policy-link:hover {
  background: var(--blobio-accent);
}

.blobio-game-links {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.blobio-game-card {
  display: grid;
  justify-items: center;
  gap: 8px;
}

.blobio-game-label {
  color: var(--blobio-fg);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
}

.blobio-game-link {
  width: 44px;
  height: 44px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background-color: var(--blobio-card);
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: border-color 140ms var(--blobio-ease);
}

.blobio-game-link:hover {
  border-color: var(--blobio-border-strong);
}
`;
}
