# 素材与依赖说明 / Attribution

本仓库为「星河粒子·祝福信圣诞树」的技术改版，仓库根目录**没有 LICENSE 文件**。代码与素材的权利归各自作者所有；本改版不附带任何再分发、商用或转售授权。

## 默认背景音乐

- 文件：`public/music/music.mp3`
- 用途：页面默认 BGM，可在工具栏「音乐」按钮开关。
- 处理：由约 25 秒的版本截断，并在开头加入约 1 秒渐入。
- 来源与授权：**来源及授权状态不明**（由项目使用者提供）。请仅用于个人自用 / 研究；公开分发、商用或转售前，必须替换为已获得授权的音乐并自行核实权利。
- 替换方式：修改 `src/config/site.js` 中的 `music.src`，把新文件放回 `public/music/` 或其它 `public/` 子目录。

## 演示预设照片

- 文件：`public/photos/1.jpg` … `public/photos/12.jpg`
- 内容：粉紫星光抽象挂饰图，用作首次访问时的照片挂件演示。
- 来源与授权：来自本次改版提供的演示素材，权利状态待确认。它们不是客户真人照片，也不应被视为已授权可商用的素材；正式上线前请替换成自有素材或确认授权。

## 运行时依赖

| 依赖 | 版本 | 许可 |
| --- | --- | --- |
| [three](https://threejs.org/) | ^0.170.0 | MIT |
| [@mediapipe/tasks-vision](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) | 0.10.35 | Apache-2.0 |
| [qrcode](https://github.com/soldair/node-qrcode) | ^1.5.4 | MIT |
| [vite](https://vitejs.dev/)（开发 / 构建） | ^6.0.0 | MIT |

- `public/mediapipe/` 下的手势模型与 WASM 文件来自 `@mediapipe/tasks-vision`，遵循 Apache-2.0。
- 页面通过 jsDelivr 加载 `@fontsource/long-cang` 与 `@fontsource/great-vibes`：字体包本身为 MIT，字体文件遵循 SIL Open Font License 1.1。

## 上游项目

本项目结构与视觉效果改自公开的 Galaxy Christmas Tree 项目（上游在线演示：<https://zwxll.github.io/galaxy-christmas-tree/>，**该地址不是本改版的地址**）。上游仓库未随本副本提供 LICENSE，商用分发需另行获得上游作者授权。

## 云端分享

本仓库为纯前端版，已删除 supabase/ 后端目录；构建与运行不依赖任何云分享服务。
