/**
 * 站点默认配置（纯前端版）
 *
 * 给不同客户改版时，通常只需要修改这里的文案与音乐路径：
 * - greeting    左上角标题 / 开场招呼
 * - blessing    开场与烟花使用的默认祝福
 * - music       默认背景音乐（放在 public/ 下，路径相对 public 根目录）
 *
 * 用户在浏览器里改过的祝福仍会保存在 localStorage，并覆盖这里的默认值。
 */
export const SITE_CONFIG = {
  greeting: 'Merry Christmas',

  blessing: {
    to: '亲爱的你',
    lines: [
      '这一年，谢谢你的陪伴',
      '星光落在你肩上，都是温柔的提醒',
      '新的一年，愿你被好好照顾',
    ],
    sender: '想念你的人',
    fireworkText: '圣诞快乐',
  },

  music: {
    src: 'music/music.mp3',
    volume: 0.4,
  },
};

export default SITE_CONFIG;
