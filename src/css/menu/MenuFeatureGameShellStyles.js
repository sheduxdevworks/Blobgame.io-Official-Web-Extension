// Game chrome: top bar, modal frame, skin grid, profile, keybindings, carousel, motion.
export function buildMenuGameShellCss({ className }) {
  const h = 'html.' + className;
  return `
/* ---------- motion tokens ---------- */
@keyframes blobio-fade-up {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes blobio-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ---------- top bar ---------- */
${h} header.header .progress-bar {
  position: relative;
  height: 28px !important;
  overflow: hidden !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-card) !important;
  box-shadow: none !important;
  transform: none !important;
}

${h} header.header .progress-bar-bg {
  border-radius: 0 !important;
  background: rgba(250, 250, 250, 0.14) !important;
  box-shadow: none !important;
  transform: none !important;
  transition: width 420ms var(--blobio-ease) !important;
}

${h} header.header .progress-bar-title {
  z-index: 1;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-mono) !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  letter-spacing: 0;
  text-shadow: none !important;
  transform: none !important;
}

${h} header.header .booster-icon-wrap {
  filter: grayscale(1) brightness(1.25);
  transition: filter 160ms var(--blobio-ease), transform 160ms var(--blobio-ease);
}

${h} header.header .booster-icon-wrap:hover {
  filter: none;
  transform: translateY(-1px);
}

/* every round game icon becomes the same flat chip as the extension toolbar */
${h} header.header .right > .icon-button,
${h} .sign-in-with .icon-button {
  box-sizing: border-box !important;
  width: 44px !important;
  height: 44px !important;
  margin-right: 8px !important;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background-color: var(--blobio-card) !important;
  background-size: 62% auto !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
  box-shadow: none !important;
  filter: grayscale(1) brightness(1.2);
  cursor: pointer;
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease), transform 140ms var(--blobio-ease), filter 140ms var(--blobio-ease) !important;
}

${h} header.header .right > .icon-button:hover,
${h} .sign-in-with .icon-button:hover {
  border-color: var(--blobio-border-strong) !important;
  background-color: var(--blobio-accent) !important;
  filter: grayscale(0) brightness(1.1);
  transform: translateY(-1px);
}

${h} header.header .right > .icon-button:active,
${h} .blobio-menu-button:active {
  transform: translateY(0) scale(0.96);
}

${h} .blobio-menu-button:hover {
  transform: translateY(-1px);
}

${h} .blobio-menu-button {
  filter: grayscale(1) brightness(1.2);
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease), transform 140ms var(--blobio-ease), filter 140ms var(--blobio-ease) !important;
}

${h} .blobio-menu-button:hover,
${h} .blobio-menu-button.is-active {
  filter: grayscale(0) brightness(1.1);
}

/* ---------- left column ---------- */
${h} .aside-1 .social-info img {
  border: 1px solid var(--blobio-border);
  border-radius: 50%;
}

${h} .aside-1,
${h} .aside-1 a {
  font-family: var(--blobio-font);
}

${h} .aside-1 .sign-in-with {
  color: var(--blobio-fg-muted) !important;
  font-size: 12px;
  text-shadow: none !important;
}

${h} .fleft.username .blobio-username-animated {
  font-size: 18px;
}

/* ---------- featured video ---------- */
${h} .video-carousel {
  font-family: var(--blobio-font) !important;
  color: var(--blobio-fg) !important;
}

${h} .video-carousel .carousel-label,
${h} .video-carousel .carousel-channel {
  color: var(--blobio-fg-muted) !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  text-shadow: none !important;
}

${h} .video-carousel .carousel-title {
  color: var(--blobio-fg) !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  text-shadow: none !important;
}

${h} .video-carousel .carousel-stage {
  overflow: hidden;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius-lg);
  background: var(--blobio-card);
}

${h} .video-carousel .carousel-thumb {
  transition: transform 500ms var(--blobio-ease), opacity 200ms ease;
}

${h} .video-carousel .carousel-stage:hover .carousel-thumb {
  transform: scale(1.03);
}

${h} .video-carousel .carousel-arrow {
  color: var(--blobio-fg-muted) !important;
  background: transparent !important;
  transition: color 140ms var(--blobio-ease);
}

${h} .video-carousel .carousel-arrow:hover {
  color: var(--blobio-fg) !important;
}

${h} .video-carousel .carousel-dot {
  background: var(--blobio-border-strong) !important;
  box-shadow: none !important;
  transition: background-color 200ms ease, width 240ms var(--blobio-ease);
}

${h} .video-carousel .carousel-dot.active {
  background: var(--blobio-fg) !important;
}

/* ---------- modal frame ---------- */
${h} .modal-bg {
  background: rgba(9, 9, 11, 0.72) !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: opacity 220ms ease, visibility 220ms ease !important;
}

${h} #modal,
${h} #profile-modal,
${h} .modal-bg > [id$="modal"] {
  overflow: hidden;
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-lg) !important;
  background: var(--blobio-bg) !important;
  box-shadow: var(--blobio-shadow) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  transition: opacity 220ms ease, transform 320ms var(--blobio-ease) !important;
}

${h} #close-modal {
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px !important;
  height: 28px !important;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius-sm);
  background: transparent !important;
  color: var(--blobio-fg-muted) !important;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease) !important;
}

${h} #close-modal:hover {
  background: var(--blobio-accent) !important;
  color: var(--blobio-fg) !important;
}

${h} #close-modal svg,
${h} #close-modal svg * {
  fill: currentColor !important;
  stroke: currentColor;
}

${h} #modal app-modal-header .header {
  border: 0 !important;
  border-bottom: 1px solid var(--blobio-border) !important;
  background: var(--blobio-bg) !important;
  box-shadow: none !important;
}

${h} #modal app-modal-header h3 {
  margin: 0;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-size: 15px !important;
  font-weight: 600 !important;
  letter-spacing: -0.01em;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
}

${h} #modal .body {
  background: var(--blobio-bg) !important;
}

${h} #modal .body .left,
${h} #modal .body .left ul {
  background: transparent !important;
}

${h} #modal .body .left ul {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 12px 8px;
  list-style: none;
}

${h} #modal .body .left li {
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
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease) !important;
}

${h} #modal .body .left li:hover {
  background: var(--blobio-muted) !important;
  color: var(--blobio-fg) !important;
}

${h} #modal .body .left li.active {
  background: var(--blobio-accent) !important;
  color: var(--blobio-fg) !important;
}

${h} #modal .body .right .inner-container {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-card) !important;
  box-shadow: none !important;
}

${h} #modal .body .right {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

${h} #modal .body .right > .inner-container {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  max-height: 100%;
  overflow: hidden;
}

${h} #modal .right .content-container {
  flex: 1 1 auto;
  min-height: 0;
  overflow-x: hidden !important;
  overflow-y: auto !important;
}

${h} #modal .scroll {
  scrollbar-width: thin;
  scrollbar-color: var(--blobio-border-strong) transparent;
}

/* search */
${h} #modal .search input {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-card) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
}

${h} #modal .search-btn {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-card) !important;
  box-shadow: none !important;
  transition: background-color 140ms var(--blobio-ease);
}

${h} #modal .search-btn:hover {
  background: var(--blobio-accent) !important;
}

${h} #modal .search-btn img {
  filter: grayscale(1) invert(1) brightness(1.2);
}

/* ---------- skins ---------- */
${h} app-skins .skin {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-lg) !important;
  background: var(--blobio-bg) !important;
  box-shadow: none !important;
  color: var(--blobio-fg) !important;
  transition: border-color 160ms var(--blobio-ease), background-color 160ms var(--blobio-ease), transform 200ms var(--blobio-ease) !important;
  animation: blobio-fade-up 300ms var(--blobio-ease) both;
}

${h} app-skins .skin:nth-child(-n+24) {
  animation-delay: calc(var(--blobio-stagger, 0) * 1ms);
}

${h} app-skins .skin:nth-child(1)  { --blobio-stagger: 0; }
${h} app-skins .skin:nth-child(2)  { --blobio-stagger: 20; }
${h} app-skins .skin:nth-child(3)  { --blobio-stagger: 40; }
${h} app-skins .skin:nth-child(4)  { --blobio-stagger: 60; }
${h} app-skins .skin:nth-child(5)  { --blobio-stagger: 80; }
${h} app-skins .skin:nth-child(6)  { --blobio-stagger: 100; }
${h} app-skins .skin:nth-child(7)  { --blobio-stagger: 120; }
${h} app-skins .skin:nth-child(8)  { --blobio-stagger: 140; }
${h} app-skins .skin:nth-child(9)  { --blobio-stagger: 160; }
${h} app-skins .skin:nth-child(10) { --blobio-stagger: 180; }
${h} app-skins .skin:nth-child(n+11):nth-child(-n+24) { --blobio-stagger: 200; }

${h} app-skins .skin:hover {
  border-color: var(--blobio-border-strong) !important;
  background: var(--blobio-muted) !important;
  transform: translateY(-2px);
}

${h} app-skins .skin:active {
  transform: translateY(0) scale(0.98);
}

${h} app-skins .skin .title {
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  text-shadow: none !important;
}

/* ---------- profile ---------- */
${h} #profile-modal,
${h} #profile-modal * {
  color: var(--blobio-fg);
  font-family: var(--blobio-font);
  text-shadow: none;
}

${h} #profile-modal table,
${h} #profile-modal [class*="info"],
${h} #profile-modal .profile-records-list {
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  background: var(--blobio-card) !important;
  box-shadow: none !important;
}

${h} #profile-modal th {
  color: var(--blobio-fg-muted);
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

${h} #profile-modal td {
  font-size: 13px;
}

${h} #profile-modal .rtd,
${h} #profile-modal td:not(:first-child) {
  font-family: var(--blobio-mono);
}

${h} #profile-modal tr {
  transition: background-color 120ms ease;
}

${h} #profile-modal tbody tr:hover {
  background: var(--blobio-muted);
}

${h} #profile-modal .progress-bar {
  height: 14px !important;
}

${h} #profile-modal button,
${h} #profile-modal a.button {
  min-width: 80px;
  padding: 8px 16px !important;
  border: 1px solid var(--blobio-primary) !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-primary) !important;
  background-image: none !important;
  box-shadow: none !important;
  color: var(--blobio-primary-fg) !important;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), transform 140ms var(--blobio-ease);
}

${h} #profile-modal button:hover {
  background: #e4e4e7 !important;
}

${h} #profile-modal button:active {
  transform: scale(0.97);
}

${h} #profile-modal a {
  color: var(--blobio-fg-muted);
  text-decoration-color: var(--blobio-border-strong);
}

${h} #profile-modal a:hover {
  color: var(--blobio-fg);
}

/* option rows: switch and label share one baseline */
${h} app-settings .grid-item:not(.keybinding):not(.blobio-extension-setting-row) {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* ---------- keybindings ---------- */
${h} app-settings .keybinding.grid-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 !important;
  padding: 3px 0 !important;
}

${h} app-settings .grid-container {
  height: auto !important;
}

${h} app-settings .keybinding input,
${h} app-settings .keybinding select {
  box-sizing: border-box;
  min-width: 44px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--blobio-border-strong) !important;
  border-bottom-width: 2px !important;
  border-radius: var(--blobio-radius) !important;
  background: var(--blobio-bg) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-mono) !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  text-align: center;
  text-transform: uppercase;
  box-shadow: none !important;
  transition: border-color 140ms var(--blobio-ease), background-color 140ms var(--blobio-ease), transform 120ms var(--blobio-ease);
}

${h} app-settings .keybinding input:hover,
${h} app-settings .keybinding select:hover {
  background: var(--blobio-muted) !important;
}

${h} app-settings .keybinding input:focus,
${h} app-settings .keybinding input.active,
${h} app-settings .keybinding input.listening {
  border-color: var(--blobio-primary) !important;
  outline: 0;
  transform: translateY(1px);
}

${h} app-settings .keybinding label {
  color: var(--blobio-fg-muted) !important;
  font-size: 13px;
}

${h} app-settings .grid-container > .title {
  margin-bottom: 8px;
  color: var(--blobio-fg-muted) !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  text-align: left !important;
}

${h} app-settings a.restore-defaults {
  display: inline-flex;
  align-items: center;
  margin-top: 12px;
  padding: 6px 12px;
  border: 1px solid var(--blobio-border);
  border-radius: var(--blobio-radius);
  color: var(--blobio-fg-muted) !important;
  font-size: 12px;
  text-decoration: none !important;
  cursor: pointer;
  transition: background-color 140ms var(--blobio-ease), color 140ms var(--blobio-ease);
}

${h} app-settings a.restore-defaults:hover {
  background: var(--blobio-accent);
  color: var(--blobio-fg) !important;
}

/* theme page */
${h} app-settings .theme_label {
  color: var(--blobio-fg-muted) !important;
  font-size: 12px;
}

${h} app-settings #bglink {
  width: 100%;
  padding: 8px 10px;
}

/* ---------- cookie notice ---------- */
${h} .cookieWarning {
  border: 1px solid var(--blobio-border) !important;
  border-radius: var(--blobio-radius-lg) !important;
  background: var(--blobio-popover) !important;
  box-shadow: var(--blobio-shadow) !important;
  color: var(--blobio-fg) !important;
  font-family: var(--blobio-font) !important;
}

${h} .cookieWarning-consent {
  border: 0 !important;
  border-radius: var(--blobio-radius-sm) !important;
  background: var(--blobio-primary) !important;
  color: var(--blobio-primary-fg) !important;
  font-weight: 600 !important;
}

/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  ${h} app-skins .skin,
  ${h} .video-carousel .carousel-thumb,
  ${h} #modal,
  ${h} .modal-bg {
    animation: none !important;
    transition: none !important;
  }
}
`;
}
