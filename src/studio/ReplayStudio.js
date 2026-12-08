import { STUDIO_CSS, STUDIO_STYLE_ID } from '../css/StudioStyles.js';

const STORAGE_KEY = 'blobio.studio.v1';
const DEFAULTS = {
  hideChat: false, hideLeaderboard: false,
  brightness: 0, contrast: 0, saturation: 0, temperature: 0, vignette: 0, grain: 0,
  resolution: '1920x1080', fps: 60, bitrate: 12, fit: 'cover',
  musicVolume: 80, fxVolume: 90,
};

const LOOK_SLIDERS = [
  ['brightness', 'Brightness', -50, 50],
  ['contrast', 'Contrast', -50, 50],
  ['saturation', 'Saturation', -100, 100],
  ['temperature', 'Temperature', -100, 100],
  ['vignette', 'Vignette', 0, 100],
  ['grain', 'Film grain', 0, 100],
];

const PADS = [
  ['whoosh', 'Whoosh'], ['impact', 'Impact'], ['ding', 'Ding'], ['riser', 'Riser'],
];

export function pageReplayStudioBootstrap(win = globalThis) {
  const doc = win.document;
  if (!doc?.documentElement || win.__blobioStudio) {
    return Boolean(win.__blobioStudio);
  }
  const studio = new ReplayStudio(win);
  win.__blobioStudio = studio;
  studio.install();
  return true;
}

class ReplayStudio {
  constructor(win) {
    this.win = win;
    this.doc = win.document;
    this.settings = this.load();
    this.replay = false;
    this.ui = null;
    this.recording = null;
    this.audio = null;
    this.music = null;
    this.musicBuffer = null;
  }

  load() {
    try {
      return { ...DEFAULTS, ...JSON.parse(this.win.localStorage.getItem(STORAGE_KEY) || '{}') };
    } catch {
      return { ...DEFAULTS };
    }
  }

  save() {
    try {
      this.win.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch { /* storage can be unavailable */ }
  }

  gameCanvas() {
    return this.doc.querySelector('#embed-html canvas') || this.doc.querySelector('canvas');
  }

  /* ---------- start: the game draws with WebGL, so the studio works on the finished frame ---------- */
  install() {
    const check = () => {
      if (this.ui) {
        return;
      }
      if (this.gameCanvas()) {
        this.replay = true;
        this.mount();
      } else {
        this.win.setTimeout(check, 700);
      }
    };
    check();
  }

  /* ---------- look ---------- */
  filterString() {
    const s = this.settings;
    const b = 1 + s.brightness / 100;
    const c = 1 + s.contrast / 100;
    const sat = 1 + s.saturation / 100;
    return 'brightness(' + b.toFixed(3) + ') contrast(' + c.toFixed(3) + ') saturate(' + sat.toFixed(3) + ')';
  }

  applyLook() {
    const s = this.settings;
    const canvas = this.gameCanvas();
    if (canvas) {
      const neutral = !s.brightness && !s.contrast && !s.saturation;
      canvas.style.filter = neutral ? '' : this.filterString();
    }
    const ui = this.ui;
    if (!ui) {
      return;
    }
    ui.vignette.style.background = s.vignette
      ? 'radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,' + (s.vignette / 100 * 0.9).toFixed(3) + ') 100%)'
      : 'none';
    ui.grain.style.opacity = String(s.grain / 100 * 0.6);
    ui.grain.style.display = s.grain ? 'block' : 'none';
    const warm = s.temperature > 0;
    ui.tint.style.background = warm ? 'rgb(255,150,50)' : 'rgb(60,140,255)';
    ui.tint.style.opacity = String(Math.abs(s.temperature) / 100 * 0.45);
    ui.tint.style.display = s.temperature ? 'block' : 'none';
    ui.chatStyle.textContent = (s.hideChat ? '#chat-wrapper, #chat { display: none !important; }' : '')
      + (s.hideLeaderboard ? '#leader-board-wrapper { display: none !important; }' : '');
  }

  /* ---------- UI ---------- */
  mount() {
    if (this.ui) {
      return;
    }
    const doc = this.doc;
    const host = doc.body || doc.documentElement;
    if (!doc.getElementById(STUDIO_STYLE_ID)) {
      const style = doc.createElement('style');
      style.id = STUDIO_STYLE_ID;
      style.textContent = STUDIO_CSS;
      (doc.head || doc.documentElement).appendChild(style);
    }
    const root = this.el('div', 'blobio-studio');
    const toggle = this.el('button', 'blobio-studio-toggle');
    toggle.type = 'button';
    toggle.append(this.el('span', 'blobio-studio-dot'), this.text('Studio'));
    const panel = this.el('aside', 'blobio-studio-panel');
    panel.setAttribute('aria-label', 'Replay studio');

    const head = this.el('div', 'blobio-studio-head');
    head.append(this.text('Replay Studio'));
    const status = this.el('div', 'blobio-studio-status');
    const tabs = this.el('div', 'blobio-studio-tabs');
    const body = this.el('div', 'blobio-studio-body');
    const pages = {};
    for (const [key, label] of [['scene', 'Scene'], ['look', 'Look'], ['audio', 'Audio'], ['export', 'Export']]) {
      const tab = this.el('button', 'blobio-studio-tab');
      tab.type = 'button';
      tab.textContent = label;
      tab.dataset.page = key;
      tabs.append(tab);
      pages[key] = this.el('div', 'blobio-studio-page');
      body.append(pages[key]);
      tab.addEventListener('click', () => this.showPage(key));
    }
    panel.append(head, tabs, body);

    this.buildScene(pages.scene);
    this.buildLook(pages.look);
    this.buildAudio(pages.audio);
    this.buildExport(pages.export, status);

    const vignette = this.el('div', 'blobio-studio-vignette');
    const tint = this.el('div', 'blobio-studio-tint');
    const grain = this.el('div', 'blobio-studio-grain');
    grain.style.backgroundImage = 'url(' + this.noiseCanvas().toDataURL() + ')';
    const chatStyle = doc.createElement('style');
    chatStyle.id = 'blobio-studio-chat';
    (doc.head || doc.documentElement).appendChild(chatStyle);

    const modal = this.buildThumbnailModal();
    root.append(vignette, tint, grain, toggle, panel, modal.root);
    host.append(root);
    this.ui = { root, toggle, panel, pages, tabs, status, vignette, tint, grain, chatStyle, modal };
    toggle.addEventListener('click', () => this.setOpen(!root.classList.contains('is-open')));
    this.showPage('scene');
    this.applyLook();
    doc.addEventListener('keydown', (event) => this.onKey(event), true);
  }

  setOpen(open) {
    this.ui.root.classList.toggle('is-open', open);
  }

  showPage(key) {
    for (const tab of this.ui.tabs.children) {
      tab.classList.toggle('is-active', tab.dataset.page === key);
    }
    for (const [name, page] of Object.entries(this.ui.pages)) {
      page.classList.toggle('is-active', name === key);
    }
  }

  buildScene(page) {
    page.append(this.title('Show on screen'));
    page.append(
      this.switchRow('Chat', 'Live chat messages', 'hideChat', true),
      this.switchRow('Leaderboard', 'Top players list', 'hideLeaderboard', true),
    );
    const hint = this.el('div', 'blobio-studio-hint');
    hint.textContent = 'Turn a switch off to hide it from the preview and from the video you record.';
    page.append(hint);
  }

  buildLook(page) {
    page.append(this.title('Colour and finish'));
    for (const [key, label, min, max] of LOOK_SLIDERS) {
      page.append(this.slider(key, label, min, max, () => this.applyLook()));
    }
    const reset = this.button('Reset look', () => {
      for (const [key] of LOOK_SLIDERS) {
        this.settings[key] = DEFAULTS[key];
      }
      this.save();
      this.syncInputs();
      this.applyLook();
    });
    page.append(reset);
  }

  buildAudio(page) {
    page.append(this.title('Music'));
    const file = this.el('input');
    file.type = 'file';
    file.accept = 'audio/*';
    file.style.display = 'none';
    const pick = this.button('Choose music file', () => file.click());
    const name = this.el('div', 'blobio-studio-hint');
    name.textContent = 'No file loaded. It starts with the recording.';
    file.addEventListener('change', async () => {
      const f = file.files?.[0];
      if (!f) {
        return;
      }
      try {
        const ctx = this.audioContext();
        this.musicBuffer = await ctx.decodeAudioData(await f.arrayBuffer());
        name.textContent = f.name + ' · ' + Math.round(this.musicBuffer.duration) + 's';
      } catch {
        name.textContent = 'That file could not be decoded.';
      }
    });
    page.append(pick, name, file, this.slider('musicVolume', 'Music volume', 0, 100, () => this.updateGains()));
    page.append(this.title('Sound effects'));
    const pads = this.el('div', 'blobio-studio-pads');
    PADS.forEach(([id, label], index) => {
      const pad = this.button('', () => this.playFx(id));
      pad.append(this.text(label), Object.assign(this.el('kbd'), { textContent: 'Alt+' + (index + 1) }));
      pads.append(pad);
    });
    page.append(pads, this.slider('fxVolume', 'FX volume', 0, 100, () => this.updateGains()));
    const hint = this.el('div', 'blobio-studio-hint');
    hint.textContent = 'Effects you trigger while recording are mixed into the video.';
    page.append(hint);
  }

  buildExport(page, status) {
    page.append(this.title('Video'));
    page.append(
      this.selectRow('Resolution', 'resolution', ['1280x720', '1920x1080', '2560x1440', '3840x2160']),
      this.selectRow('Frame rate', 'fps', ['24', '30', '60'], true),
      this.selectRow('Framing', 'fit', ['cover', 'contain']),
      this.slider('bitrate', 'Bitrate (Mb/s)', 2, 40, null),
    );
    const record = this.button('Start recording', () => this.toggleRecording(record), 'is-primary');
    this.ui_record = record;
    const shot = this.button('Thumbnail editor', () => this.openThumbnail());
    page.append(record, shot, status);
    const hint = this.el('div', 'blobio-studio-hint');
    hint.textContent = 'Recording captures the replay as it plays, in real time. Restart the replay, press record, then stop at the end.';
    page.append(hint);
  }

  /* ---------- small DOM helpers ---------- */
  el(tag, className) {
    const node = this.doc.createElement(tag);
    if (className) {
      node.className = className;
    }
    return node;
  }

  text(value) {
    return this.doc.createTextNode(value);
  }

  title(value) {
    const node = this.el('div', 'blobio-studio-title');
    node.textContent = value;
    return node;
  }

  button(label, onClick, extra = '') {
    const node = this.el('button', 'blobio-studio-btn ' + extra);
    node.type = 'button';
    if (label) {
      node.textContent = label;
    }
    node.addEventListener('click', onClick);
    return node;
  }

  switchRow(label, hint, key, inverted) {
    const row = this.el('label', 'blobio-studio-row');
    const copy = this.el('div');
    copy.append(this.text(label));
    const small = this.el('small');
    small.textContent = hint;
    copy.append(small);
    const sw = this.el('span', 'blobio-studio-switch');
    const input = this.el('input');
    input.type = 'checkbox';
    input.dataset.key = key;
    input.dataset.inverted = inverted ? '1' : '';
    input.checked = inverted ? !this.settings[key] : Boolean(this.settings[key]);
    input.addEventListener('change', () => {
      this.settings[key] = inverted ? !input.checked : input.checked;
      this.save();
      this.applyLook();
    });
    sw.append(input, this.el('span'));
    row.append(copy, sw);
    return row;
  }

  slider(key, label, min, max, onChange) {
    const row = this.el('label', 'blobio-studio-slider');
    const name = this.el('span');
    name.textContent = label;
    const input = this.el('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.step = '1';
    input.dataset.key = key;
    const out = this.el('output');
    const paint = () => { out.textContent = String(this.settings[key]); };
    input.value = String(this.settings[key]);
    paint();
    input.addEventListener('input', () => {
      this.settings[key] = Number(input.value);
      paint();
      onChange?.();
    });
    input.addEventListener('change', () => this.save());
    row.append(name, input, out);
    return row;
  }

  selectRow(label, key, values, numeric = false) {
    const row = this.el('label', 'blobio-studio-row');
    row.append(this.text(label));
    const select = this.el('select');
    select.dataset.key = key;
    for (const value of values) {
      const option = this.el('option');
      option.value = value;
      option.textContent = value;
      select.append(option);
    }
    select.value = String(this.settings[key]);
    select.addEventListener('change', () => {
      this.settings[key] = numeric ? Number(select.value) : select.value;
      this.save();
    });
    row.append(select);
    return row;
  }

  syncInputs() {
    for (const input of this.ui.panel.querySelectorAll('input[data-key][type=range]')) {
      input.value = String(this.settings[input.dataset.key]);
      input.dispatchEvent(new Event('input'));
    }
  }

  noiseCanvas() {
    const size = 128;
    const canvas = this.doc.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(size, size);
    for (let i = 0; i < image.data.length; i += 4) {
      const v = Math.random() * 255;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
      image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }

  /* ---------- audio ---------- */
  audioContext() {
    if (this.audio) {
      return this.audio.ctx;
    }
    const Context = this.win.AudioContext || this.win.webkitAudioContext;
    const ctx = new Context();
    const master = ctx.createGain();
    const musicGain = ctx.createGain();
    const fxGain = ctx.createGain();
    const record = ctx.createMediaStreamDestination();
    musicGain.connect(master);
    fxGain.connect(master);
    master.connect(ctx.destination);
    master.connect(record);
    this.audio = { ctx, master, musicGain, fxGain, record };
    this.updateGains();
    return ctx;
  }

  updateGains() {
    if (!this.audio) {
      return;
    }
    this.audio.musicGain.gain.value = this.settings.musicVolume / 100;
    this.audio.fxGain.gain.value = this.settings.fxVolume / 100;
  }

  startMusic() {
    if (!this.musicBuffer) {
      return;
    }
    const ctx = this.audioContext();
    this.stopMusic();
    const source = ctx.createBufferSource();
    source.buffer = this.musicBuffer;
    source.connect(this.audio.musicGain);
    source.start();
    this.music = source;
  }

  stopMusic() {
    try { this.music?.stop(); } catch { /* already stopped */ }
    this.music = null;
  }

  playFx(id) {
    const ctx = this.audioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const t = ctx.currentTime;
    const out = this.audio.fxGain;
    const tone = (type, from, to, length, peak) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(from, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + length);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + length + 0.05);
    };
    const noise = (length, f0, f1, peak) => {
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.2;
      filter.frequency.setValueAtTime(f0, t);
      filter.frequency.exponentialRampToValueAtTime(f1, t + length);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + length * 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      src.connect(filter).connect(gain).connect(out);
      src.start(t);
    };
    if (id === 'whoosh') noise(0.7, 300, 5000, 0.9);
    if (id === 'impact') { tone('sine', 140, 38, 0.6, 1); noise(0.25, 2000, 200, 0.6); }
    if (id === 'ding') { tone('sine', 880, 880, 1.2, 0.7); tone('sine', 1760, 1760, 0.8, 0.25); }
    if (id === 'riser') { tone('sawtooth', 160, 1400, 1.6, 0.35); noise(1.6, 400, 6000, 0.5); }
  }

  onKey(event) {
    if (!event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const index = Number(event.key) - 1;
    if (index >= 0 && index < PADS.length) {
      event.preventDefault();
      this.playFx(PADS[index][0]);
    }
  }

  /* ---------- compositing shared by video and thumbnail ---------- */
  drawLook(ctx, source, w, h, fit) {
    const s = this.settings;
    const sw = source.width;
    const sh = source.height;
    const scale = fit === 'contain' ? Math.min(w / sw, h / sh) : Math.max(w / sw, h / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    ctx.save();
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.filter = this.filterString();
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, (w - dw) / 2, (h - dh) / 2, dw, dh);
    ctx.filter = 'none';
    if (s.temperature) {
      ctx.globalCompositeOperation = 'soft-light';
      ctx.globalAlpha = Math.abs(s.temperature) / 100 * 0.45;
      ctx.fillStyle = s.temperature > 0 ? 'rgb(255,150,50)' : 'rgb(60,140,255)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (s.vignette) {
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) / 2);
      g.addColorStop(0.45, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,' + (s.vignette / 100 * 0.9).toFixed(3) + ')');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    if (s.grain) {
      this.grainPattern ||= ctx.createPattern(this.noiseCanvas(), 'repeat');
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = s.grain / 100 * 0.6;
      ctx.fillStyle = this.grainPattern;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  /* ---------- recording ---------- */
  pickMime() {
    const list = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
    return list.find((type) => this.win.MediaRecorder?.isTypeSupported?.(type)) || '';
  }

  toggleRecording(button) {
    if (this.recording) {
      this.stopRecording(button);
    } else {
      this.startRecording(button);
    }
  }

  startRecording(button) {
    const source = this.gameCanvas();
    if (!source || !this.win.MediaRecorder) {
      this.say('Recording is not supported in this browser.');
      return;
    }
    const [w, h] = this.settings.resolution.split('x').map(Number);
    const out = this.doc.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');
    const stream = out.captureStream(this.settings.fps);
    const audioCtx = this.audioContext();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    for (const track of this.audio.record.stream.getAudioTracks()) {
      stream.addTrack(track);
    }
    const mimeType = this.pickMime();
    const recorder = new this.win.MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: this.settings.bitrate * 1_000_000,
    });
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data?.size) chunks.push(event.data); };
    const startedAt = performance.now();
    const state = { recorder, chunks, mimeType: recorder.mimeType || mimeType, startedAt, raf: 0, last: 0, timer: 0 };
    const interval = 1000 / this.settings.fps;
    const frame = (now) => {
      if (this.recording !== state) {
        return;
      }
      if (now - state.last >= interval - 2) {
        state.last = now;
        this.drawLook(ctx, source, w, h, this.settings.fit);
      }
      state.raf = this.win.requestAnimationFrame(frame);
    };
    this.recording = state;
    recorder.start(1000);
    this.startMusic();
    state.raf = this.win.requestAnimationFrame(frame);
    state.timer = this.win.setInterval(() => {
      const seconds = Math.floor((performance.now() - startedAt) / 1000);
      this.say('Recording ' + String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0'));
    }, 500);
    this.ui.root.classList.add('is-recording');
    button.textContent = 'Stop recording';
    button.classList.remove('is-primary');
    button.classList.add('is-danger');
  }

  stopRecording(button) {
    const state = this.recording;
    if (!state) {
      return;
    }
    this.recording = null;
    this.win.cancelAnimationFrame(state.raf);
    this.win.clearInterval(state.timer);
    this.stopMusic();
    state.recorder.onstop = () => {
      const type = state.mimeType || 'video/webm';
      const blob = new Blob(state.chunks, { type });
      const ext = type.includes('mp4') ? 'mp4' : 'webm';
      this.download(blob, 'blob-replay-' + this.stamp() + '.' + ext);
      this.say('Saved ' + (blob.size / 1048576).toFixed(1) + ' MB.');
    };
    state.recorder.stop();
    this.ui.root.classList.remove('is-recording');
    button.textContent = 'Start recording';
    button.classList.add('is-primary');
    button.classList.remove('is-danger');
  }

  say(message) {
    if (this.ui) {
      this.ui.status.textContent = message;
    }
  }

  stamp() {
    return new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
  }

  download(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = this.doc.createElement('a');
    a.href = url;
    a.download = name;
    this.doc.body.append(a);
    a.click();
    a.remove();
    this.win.setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  /* ---------- thumbnail editor ---------- */
  buildThumbnailModal() {
    const root = this.el('div', 'blobio-studio-modal');
    const dialog = this.el('div', 'blobio-studio-dialog');
    const stage = this.el('div', 'blobio-studio-stage');
    const canvas = this.el('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    stage.append(canvas);
    const side = this.el('div', 'blobio-studio-side');
    const state = { title: '', size: 12, pos: 'bottom', color: '#ffffff', stroke: 6, dim: 35, zoom: 100, x: 0, y: 0, snapshot: null };
    const refresh = () => this.renderThumbnail(canvas, state);
    const field = (label, control) => {
      const wrap = this.el('label');
      wrap.append(this.text(label), control);
      return wrap;
    };
    const title = this.el('input');
    title.type = 'text';
    title.placeholder = 'Title text';
    title.addEventListener('input', () => { state.title = title.value; refresh(); });
    const range = (key, min, max) => {
      const input = this.el('input');
      input.type = 'range';
      input.min = String(min);
      input.max = String(max);
      input.value = String(state[key]);
      input.addEventListener('input', () => { state[key] = Number(input.value); refresh(); });
      return input;
    };
    const pos = this.el('select');
    for (const value of ['top', 'center', 'bottom']) {
      const option = this.el('option');
      option.value = value;
      option.textContent = value;
      pos.append(option);
    }
    pos.value = state.pos;
    pos.addEventListener('change', () => { state.pos = pos.value; refresh(); });
    const color = this.el('input');
    color.type = 'color';
    color.value = state.color;
    color.addEventListener('input', () => { state.color = color.value; refresh(); });
    const recapture = this.button('Capture current frame', () => this.snapshot(state, refresh));
    const png = this.button('Download PNG', () => canvas.toBlob((b) => b && this.download(b, 'blob-thumbnail-' + this.stamp() + '.png'), 'image/png'), 'is-primary');
    const jpg = this.button('Download JPG', () => canvas.toBlob((b) => b && this.download(b, 'blob-thumbnail-' + this.stamp() + '.jpg'), 'image/jpeg', 0.92));
    const close = this.button('Close', () => root.classList.remove('is-open'));
    side.append(
      this.title('Thumbnail'), field('Title', title), field('Text size', range('size', 4, 24)),
      field('Position', pos), field('Text colour', color), field('Outline', range('stroke', 0, 16)),
      field('Darken', range('dim', 0, 80)), field('Zoom', range('zoom', 100, 300)),
      field('Move X', range('x', -100, 100)), field('Move Y', range('y', -100, 100)),
      recapture, png, jpg, close,
    );
    dialog.append(stage, side);
    root.append(dialog);
    root.addEventListener('click', (event) => { if (event.target === root) root.classList.remove('is-open'); });
    return { root, canvas, state, refresh };
  }

  // The game renders with WebGL and does not keep its buffer, so the frame is copied
  // inside an animation frame callback, right after the game has drawn it.
  snapshot(state, done) {
    const source = this.gameCanvas();
    if (!source) {
      return;
    }
    this.win.requestAnimationFrame(() => {
      const copy = this.doc.createElement('canvas');
      copy.width = source.width;
      copy.height = source.height;
      this.drawLook(copy.getContext('2d'), source, copy.width, copy.height, 'cover');
      state.snapshot = copy;
      done?.();
    });
  }

  openThumbnail() {
    const { modal } = this.ui;
    this.snapshot(modal.state, () => {
      modal.refresh();
      modal.root.classList.add('is-open');
    });
  }

  renderThumbnail(canvas, state) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    const src = state.snapshot;
    if (src) {
      const zoom = state.zoom / 100;
      const base = Math.max(w / src.width, h / src.height) * zoom;
      const dw = src.width * base;
      const dh = src.height * base;
      const maxX = Math.max(0, (dw - w) / 2);
      const maxY = Math.max(0, (dh - h) / 2);
      ctx.drawImage(src, (w - dw) / 2 - state.x / 100 * maxX, (h - dh) / 2 - state.y / 100 * maxY, dw, dh);
    }
    if (state.dim) {
      const g = ctx.createLinearGradient(0, state.pos === 'top' ? 0 : h, 0, state.pos === 'top' ? h : 0);
      g.addColorStop(0, 'rgba(0,0,0,' + (state.dim / 100).toFixed(2) + ')');
      g.addColorStop(0.7, 'rgba(0,0,0,0)');
      ctx.fillStyle = state.pos === 'center' ? 'rgba(0,0,0,' + (state.dim / 200).toFixed(2) + ')' : g;
      ctx.fillRect(0, 0, w, h);
    }
    if (state.title) {
      const size = Math.round(h * state.size / 100);
      ctx.font = '800 ' + size + 'px Ubuntu, Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      const y = state.pos === 'top' ? h * 0.16 : state.pos === 'center' ? h / 2 : h * 0.84;
      if (state.stroke) {
        ctx.lineWidth = state.stroke * 2;
        ctx.strokeStyle = '#000';
        ctx.strokeText(state.title, w / 2, y, w * 0.92);
      }
      ctx.fillStyle = state.color;
      ctx.fillText(state.title, w / 2, y, w * 0.92);
    }
  }
}
