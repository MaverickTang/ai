# Mavericreate AI Atlas — AI 学科交互知识星图总门户

> 覆盖整个人工智能学科与个人前沿论文解读的统一入口，对应部署地址：[https://mavericreate.top/ai/](https://mavericreate.top/ai/)。

- 个人主页：[mavericreate.top](https://mavericreate.top/)
- 博客文章：[mavericreate.top/Blogs](https://www.mavericreate.top/Blogs)
- 已上线 L1 核心主干：[llm-explainer](https://mavericreate.top/llm-explainer/)（7 章）
- 已上线 L3 论文解读：[heterospec--explainer](https://mavericreate.top/heterospec--explainer/)（6 章，RefBound 主线）
- 长期演进路线图：[`docs/ai_explainer_roadmap.md`](./docs/ai_explainer_roadmap.md)

## 核心功能

1. **4 层交互式 AI 学科知识星图（L0 → L1 → L2 → L3）**
   - 区分「第一层 · 通用 AI 科普体系」与「第二层 · 个人科研论文解读站」。
   - 支持点击任意节点查看档案、前置依赖、下游解锁与真实章节清单；支持路线高亮与光流暂停 / `1×` / `0.5×` 调速。
2. **同域 `localStorage` 学习进度汇总**
   - 因为 `/ai/`、`/llm-explainer/`、`/heterospec--explainer/` 全部挂载在同一域名 `https://mavericreate.top` 下，总门户直接兼容读取并双向同步以下两个子站原始 Key，**不会破坏子站的数据结构**：
     - `llm-explainer-completed-v1`（对象格式：`{ ch1: true, ... }`）
     - `heterospec-completed-v1`（数组格式：`['ch1', ...]`）
   - 多标签页同时打开子站和总门户时，在子站勾选掌握后切回 `/ai/` 会自动刷新进度。
3. **可筛选专题目录 & 跨层学科速查词典**
   - 支持按状态（全部 / 已上线 / 规划池）、层级（L0–L3）与关键词检索全部专题。
   - 顶栏「学科速查」弹窗内置约 20 条跨层核心概念，点击即可在星图定位到对应专题。

## 视觉与技术规范

- 技术栈：`React 18` + `Vite 6` + `lucide-react` + 原生 CSS 变量（100% 纯静态前端，无外部 CDN/字体强依赖）。
- 视觉语言：**Obsidian Editorial Dark**（对齐 `mavericreate.top`：背景 `#0b0b0c`、卡片 `#121214`、暖骨白 `#f2efe9`、陶土珊瑚强调色 `#d4735e`、`1px` 细线、直角容器 + 胶囊控件、零阴影）。
- 路径配置：`vite.config.js` 设置 `base: './'`，可直接部署于任意 GitHub Pages 子路径。

## 本地运行与构建

```bash
npm install
npm run dev
npm run build
npm run preview
```

## SSH 推送与 GitHub Pages 部署

```bash
git init -b main
git add .
git commit -m "feat: initial AI atlas portal"
git remote add origin git@github.com:MaverickTang/ai.git
git push -u origin main
```

> **防白屏必读**：推送完成后，请务必打开 GitHub 仓库 → **Settings → Pages → Build and deployment → Source**，将其从默认的 `Deploy from a branch` 切换为 **`GitHub Actions`**。否则 GitHub Pages 会直接提供未构建的源码 `index.html`，导致 JS 请求 404 整页白屏。
