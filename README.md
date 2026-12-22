# Mavericreate AI Atlas — AI 学科总门户

> 极简三段式 AI 学科总门户，部署地址：[https://mavericreate.top/ai/](https://mavericreate.top/ai/)。

- 个人主页：[mavericreate.top](https://mavericreate.top/)
- 博客文章：[mavericreate.top/Blogs](https://www.mavericreate.top/Blogs)
- 已上线 L1 核心主干：[llm-explainer](https://mavericreate.top/llm-explainer/)（7 章）
- 已上线 L3 论文解读：[heterospec--explainer](https://mavericreate.top/heterospec--explainer/)（6 章，RefBound 主线）
- 长期演进路线图：[`docs/ai_explainer_roadmap.md`](./docs/ai_explainer_roadmap.md)

## 页面结构

1. **01 / 现代 AI 大收敛范式**：展开拆解“万物皆 Token + Transformer 骨干 + 预训练 / 后训练”，附 4 领域交互对照条（点击可定位下方星图）。
2. **02 / 4 层 AI 学科交互知识星图**：支持路线高亮、光流启停与 `1× / 0.5×` 调速、点击节点查看依赖与章节清单，并兼容同步同域 `localStorage` 进度（`llm-explainer-completed-v1` / `heterospec-completed-v1`）。
3. **03 / 推进里程碑**：记录 `Milestone 0` → `Milestone 3+` 的上线状态与直达链接。

## 本地运行与构建

```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages 部署

仓库内置 `.github/workflows/deploy.yml` 与 `vite.config.js` 的 `base: './'`，且已配置 GitHub Pages Source 为 **`GitHub Actions`**，推送到 `main` 后自动构建并发布到 `https://mavericreate.top/ai/`。
