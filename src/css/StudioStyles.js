export const STUDIO_STYLE_ID = 'blobio-studio-style';

export const STUDIO_CSS = `
.blobio-studio, .blobio-studio * { box-sizing: border-box; }

.blobio-studio {
  --s-bg: #09090b; --s-card: #0c0c0f; --s-muted: #18181b; --s-accent: #27272a;
  --s-border: #27272a; --s-border-strong: #3f3f46; --s-fg: #fafafa; --s-fg-muted: #a1a1aa;
  --s-ring: rgba(250, 250, 250, 0.32); --s-danger: #f87171;
  --s-ease: cubic-bezier(0.32, 0.72, 0, 1);
  font: 13px/1.4 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Inter, sans-serif;
  color: var(--s-fg);
}

.blobio-studio-toggle {
  position: fixed; right: 16px; bottom: 16px; z-index: 2147483000;
  display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px;
  border: 1px solid var(--s-border); border-radius: 8px; background: var(--s-bg); color: var(--s-fg);
  font: inherit; font-weight: 500; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,.5);
  transition: border-color 140ms var(--s-ease), background-color 140ms var(--s-ease), transform 140ms var(--s-ease);
  animation: blobio-studio-in 320ms var(--s-ease) both;
}
.blobio-studio-toggle:hover { border-color: var(--s-border-strong); background: var(--s-muted); transform: translateY(-1px); }
.blobio-studio-toggle:focus-visible, .blobio-studio button:focus-visible, .blobio-studio input:focus-visible, .blobio-studio select:focus-visible { outline: 2px solid var(--s-ring); outline-offset: 2px; }
.blobio-studio-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--s-fg-muted); }
.blobio-studio.is-recording .blobio-studio-dot { background: var(--s-danger); animation: blobio-studio-pulse 1s ease-in-out infinite; }

.blobio-studio-panel {
  position: fixed; top: 12px; right: 12px; bottom: 60px; z-index: 2147483000; width: 320px;
  display: flex; flex-direction: column; overflow: hidden;
  border: 1px solid var(--s-border); border-radius: 12px; background: rgba(9,9,11,.94);
  backdrop-filter: blur(12px); box-shadow: 0 8px 24px rgba(0,0,0,.5);
  transform: translateX(16px) scale(.98); opacity: 0; pointer-events: none;
  transition: transform 280ms var(--s-ease), opacity 200ms ease;
}
.blobio-studio.is-open .blobio-studio-panel { transform: none; opacity: 1; pointer-events: auto; }

.blobio-studio-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-bottom: 1px solid var(--s-border); font-weight: 600; font-size: 14px; }
.blobio-studio-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin: 10px 12px 0; padding: 4px; border-radius: 8px; background: var(--s-muted); }
.blobio-studio-tab { height: 28px; border: 0; border-radius: 6px; background: transparent; color: var(--s-fg-muted); font: inherit; font-size: 12px; font-weight: 500; cursor: pointer; transition: background-color 140ms var(--s-ease), color 140ms var(--s-ease); }
.blobio-studio-tab:hover { color: var(--s-fg); }
.blobio-studio-tab.is-active { background: var(--s-bg); color: var(--s-fg); box-shadow: 0 1px 2px rgba(0,0,0,.4); }

.blobio-studio-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 12px; scrollbar-width: thin; scrollbar-color: var(--s-border-strong) transparent; }
.blobio-studio-page { display: none; gap: 8px; }
.blobio-studio-page.is-active { display: grid; animation: blobio-studio-fade 200ms var(--s-ease); }

.blobio-studio-title { margin: 6px 0 0; color: var(--s-fg-muted); font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
.blobio-studio-row { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: 10px; min-height: 34px; padding: 6px 10px; border: 1px solid var(--s-border); border-radius: 8px; background: var(--s-card); }
.blobio-studio-row small { display: block; color: var(--s-fg-muted); font-size: 11px; }
.blobio-studio-slider { display: grid; grid-template-columns: 84px minmax(0,1fr) 38px; align-items: center; gap: 8px; padding: 4px 2px; }
.blobio-studio-slider output { color: var(--s-fg-muted); font: 11px ui-monospace, Menlo, monospace; text-align: right; }

.blobio-studio input[type=range] { width: 100%; height: 16px; margin: 0; background: transparent; -webkit-appearance: none; appearance: none; cursor: pointer; }
.blobio-studio input[type=range]::-webkit-slider-runnable-track { height: 4px; border-radius: 999px; background: var(--s-accent); }
.blobio-studio input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; margin-top: -5px; border: 1px solid var(--s-border-strong); border-radius: 50%; background: var(--s-fg); }
.blobio-studio input[type=range]::-moz-range-track { height: 4px; border-radius: 999px; background: var(--s-accent); }
.blobio-studio input[type=range]::-moz-range-thumb { width: 12px; height: 12px; border: 1px solid var(--s-border-strong); border-radius: 50%; background: var(--s-fg); }

.blobio-studio-switch { position: relative; width: 36px; height: 20px; flex: none; }
.blobio-studio-switch input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.blobio-studio-switch span { position: absolute; inset: 0; border: 1px solid var(--s-border-strong); border-radius: 999px; background: var(--s-muted); transition: background-color 160ms var(--s-ease), border-color 160ms var(--s-ease); pointer-events: none; }
.blobio-studio-switch span::before { content: ""; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%; background: var(--s-fg-muted); transition: transform 160ms var(--s-ease), background-color 160ms var(--s-ease); }
.blobio-studio-switch input:checked + span { background: var(--s-fg); border-color: var(--s-fg); }
.blobio-studio-switch input:checked + span::before { transform: translateX(16px); background: var(--s-bg); }

.blobio-studio select, .blobio-studio input[type=text], .blobio-studio input[type=number] { height: 30px; padding: 0 8px; border: 1px solid var(--s-border); border-radius: 6px; background: var(--s-bg); color: var(--s-fg); font: inherit; }
.blobio-studio-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 12px; border: 1px solid var(--s-border); border-radius: 8px; background: var(--s-card); color: var(--s-fg); font: inherit; font-weight: 500; cursor: pointer; transition: background-color 140ms var(--s-ease), border-color 140ms var(--s-ease), transform 140ms var(--s-ease); }
.blobio-studio-btn:hover { background: var(--s-accent); border-color: var(--s-border-strong); }
.blobio-studio-btn:active { transform: scale(.97); }
.blobio-studio-btn.is-primary { border-color: var(--s-fg); background: var(--s-fg); color: #18181b; }
.blobio-studio-btn.is-primary:hover { background: #e4e4e7; }
.blobio-studio-btn.is-danger { border-color: var(--s-danger); background: var(--s-danger); color: #18181b; }
.blobio-studio-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.blobio-studio-pads { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.blobio-studio-pads .blobio-studio-btn { height: 44px; flex-direction: column; gap: 0; font-size: 11px; }
.blobio-studio-pads kbd { color: var(--s-fg-muted); font: 10px ui-monospace, monospace; }
.blobio-studio-status { min-height: 18px; color: var(--s-fg-muted); font-size: 12px; }
.blobio-studio-hint { color: var(--s-fg-muted); font-size: 11px; }

.blobio-studio-vignette { position: fixed; inset: 0; z-index: 5; pointer-events: none; }
.blobio-studio-grain { position: fixed; inset: 0; z-index: 5; pointer-events: none; mix-blend-mode: overlay; }
.blobio-studio-tint { position: fixed; inset: 0; z-index: 5; pointer-events: none; mix-blend-mode: soft-light; }

.blobio-studio-modal { position: fixed; inset: 0; z-index: 2147483100; display: none; align-items: center; justify-content: center; background: rgba(9,9,11,.78); backdrop-filter: blur(6px); }
.blobio-studio-modal.is-open { display: flex; animation: blobio-studio-fade 200ms ease; }
.blobio-studio-dialog { display: grid; grid-template-columns: minmax(0,1fr) 280px; width: min(1100px, calc(100vw - 32px)); max-height: calc(100vh - 32px); overflow: hidden; border: 1px solid var(--s-border); border-radius: 12px; background: var(--s-bg); box-shadow: 0 8px 24px rgba(0,0,0,.5); animation: blobio-studio-in 280ms var(--s-ease); }
.blobio-studio-stage { display: grid; place-items: center; padding: 16px; background: var(--s-card); min-height: 0; }
.blobio-studio-stage canvas { max-width: 100%; max-height: calc(100vh - 96px); border: 1px solid var(--s-border); border-radius: 8px; }
.blobio-studio-side { display: grid; align-content: start; gap: 8px; padding: 14px; overflow-y: auto; border-left: 1px solid var(--s-border); }
.blobio-studio-side label { display: grid; gap: 4px; color: var(--s-fg-muted); font-size: 12px; }
.blobio-studio-side input[type=text] { width: 100%; }

@keyframes blobio-studio-in { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes blobio-studio-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes blobio-studio-pulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .blobio-studio * { animation: none !important; transition: none !important; } }
`;
