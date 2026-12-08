import { SITE_CONFIG } from '../config/site.js';

/** 把 public/ 下的相对路径解析成带 Vite base 的可用地址。 */
export function resolvePublicUrl(path) {
  const clean = String(path || '').replace(/^\/+/, '');
  if (!clean) return '';
  const base = import.meta.env?.BASE_URL || '';
  if (base) {
    return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
  }
  if (typeof document !== 'undefined' && document.baseURI) {
    return new URL(clean, document.baseURI).href;
  }
  return clean;
}

/**
 * 轻量背景音乐控制器。
 * - 默认开启，首次用户交互后播放（绕过浏览器自动播放限制）
 * - 工具栏按钮可随时静音 / 继续
 * - 音频文件缺失时安静失败，不影响页面其它功能
 */
export class BackgroundMusic {
  constructor(audio, options = SITE_CONFIG.music) {
    this.audio = audio;
    this.options = options || {};
    this.enabled = true;
    this.hasStarted = false;
    this.failed = false;
    this.onChange = () => {};
    this._unbindFirstGesture = () => {};

    if (!this.audio) return;

    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.audio.volume = Math.max(0, Math.min(1, Number(this.options.volume) || 0.4));
    if (this.options.src) {
      this.audio.src = resolvePublicUrl(this.options.src);
    }

    this.audio.addEventListener('playing', () => {
      this.hasStarted = true;
      this.failed = false;
      this._emit();
    });
    this.audio.addEventListener('pause', () => this._emit());
    this.audio.addEventListener('error', () => {
      this.failed = true;
      this._emit();
    });

    this._bindFirstGesture();
  }

  setOnChange(callback) {
    this.onChange = typeof callback === 'function' ? callback : () => {};
  }

  _emit() {
    this.onChange();
  }

  _bindFirstGesture() {
    if (typeof window === 'undefined') return;

    const startFromGesture = (event) => {
      if (event?.target?.closest?.('#btn-music')) return;
      this._unbindFirstGesture();
      if (this.enabled) this.play();
    };

    this._unbindFirstGesture = () => {
      window.removeEventListener('pointerdown', startFromGesture, true);
      window.removeEventListener('keydown', startFromGesture, true);
      this._unbindFirstGesture = () => {};
    };

    window.addEventListener('pointerdown', startFromGesture, true);
    window.addEventListener('keydown', startFromGesture, true);
  }

  play() {
    if (!this.audio) return;
    try {
      const promise = this.audio.play();
      if (promise?.catch) promise.catch(() => {});
    } catch {
      // 自动播放受限或音频不可用时保持静默
    }
    this._emit();
  }

  /**
   * 首次点击音乐按钮时应当「开始播放」，而不是把默认开启的音乐关掉。
   * 已经播放过（或因手动切换进入暂停）之后，按钮才是常规开关。
   */
  toggle() {
    if (!this.audio) return false;
    if (this.enabled && !this.hasStarted && !this.audio.paused) {
      this.hasStarted = true;
    }

    if (this.enabled && !this.hasStarted) {
      this.play();
      return true;
    }

    this.enabled = !this.enabled;
    if (this.enabled) this.play();
    else this.audio.pause();
    this._emit();
    return this.enabled;
  }

  dispose() {
    this._unbindFirstGesture();
    try {
      this.audio?.pause();
    } catch {
      // 忽略
    }
  }
}
