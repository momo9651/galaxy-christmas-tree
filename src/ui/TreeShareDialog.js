import { CLOUD_SHARE_DISABLED_MESSAGE } from '../storage/TreeShare.js';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function isMobileDevice(win = globalThis.window, nav = globalThis.navigator) {
  const ua = nav?.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(ua)) return true;
  return Boolean(win?.matchMedia?.('(pointer: coarse)')?.matches);
}

export function canShareImageFile(file, nav = globalThis.navigator) {
  if (!file || typeof nav?.share !== 'function') return false;
  if (typeof nav.canShare !== 'function') return true;
  try {
    return Boolean(nav.canShare({ files: [file] }));
  } catch {
    return false;
  }
}

export function savePosterImage({
  blob,
  file,
  filename,
  mobile = isMobileDevice(),
  nav = globalThis.navigator,
  doc = globalThis.document,
  urlApi = globalThis.URL,
}) {
  if (mobile) {
    if (canShareImageFile(file, nav)) {
      const sharePromise = nav.share({ files: [file] });
      return Promise.resolve(sharePromise).then(
        () => ({ outcome: 'shared', message: '已调起系统保存，请在相册中查看海报照片。' }),
        (err) =>
          err?.name === 'AbortError'
            ? { outcome: 'cancelled', message: '已取消系统保存，也可直接长按上方海报选择「存储到照片」。' }
            : { outcome: 'long-press', message: '当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。' }
      );
    }
    return Promise.resolve({
      outcome: 'long-press',
      message: '请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。',
    });
  }

  if (!blob) {
    return Promise.resolve({ outcome: 'error', message: '海报导出失败，请右键海报保存' });
  }
  const href = urlApi.createObjectURL(blob);
  const a = doc.createElement('a');
  a.href = href;
  a.download = filename;
  doc.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => urlApi.revokeObjectURL(href), 15000);
  return Promise.resolve({ outcome: 'downloaded', message: '海报已开始下载。' });
}

/**
 * 纯前端版：保留分享入口的外观与键盘可达性，但不再上传任何数据。
 * 点击「分享圣诞树 / 管理分享」时只展示中文说明，不访问 Supabase。
 */
export class TreeShareDialog {
  constructor() {
    this.dialog = document.getElementById('tree-share-dialog');
    this.title = document.getElementById('tree-share-title');
    this.content = document.getElementById('tree-share-content');
    this.status = document.getElementById('tree-share-status');

    if (!this.dialog) return;
    document.getElementById('btn-tree-share')?.addEventListener('click', () => {
      this.showClosed('分享圣诞树');
    });
    document.getElementById('btn-tree-share-manage')?.addEventListener('click', () => {
      this.showClosed('管理分享');
    });
  }

  open(title) {
    if (!this.dialog) return;
    this.title.textContent = title;
    this.content.replaceChildren();
    if (this.status) this.status.textContent = '';
    if (!this.dialog.open) this.dialog.showModal();
  }

  showClosed(title) {
    this.open(title);
    const note = element(
      'p',
      `${CLOUD_SHARE_DISABLED_MESSAGE}。照片与祝福只保存在当前浏览器中，不会上传到任何服务器。`,
      'photo-modal-tip'
    );
    const tip = element(
      'p',
      '仍可正常使用本地照片上传、清空与祝福编辑；如需带走作品，请使用浏览器的截图 / 录屏功能。',
      'photo-modal-tip'
    );
    this.content.append(note, tip);
  }
}
