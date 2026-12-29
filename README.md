# Mavericreate AI Atlas — 现代 AI 交互知识星图

> 零 Hero、开屏即星图的极简三段式现代 AI（深度学习与大模型）门户，部署地址：[https://mavericreate.top/ai/](https://mavericreate.top/ai/)。
>
> 聚焦深度学习、Transformer 大模型、AI Infra 与 Agent 主线（6 站 49 章现已主体完工）；早期符号主义与经典统计学习暂未展开。集成电路、类脑硬件与脑机接口等方向若展开专题，将另建独立站点承载。

- 个人主页：[mavericreate.top](https://mavericreate.top/)
- 博客文章：[mavericreate.top/Blogs](https://www.mavericreate.top/Blogs)
- 已上线 L0 通用地基：[dl-foundations](https://mavericreate.top/dl-foundations/)（8 章）
- 已上线 L1 核心主干：[llm-explainer](https://mavericreate.top/llm-explainer/)（7 章）
- 已上线 L2 多模态与视觉：[vlm-explainer](https://mavericreate.top/vlm-explainer/)（6 章）
- 已上线 L2 AI Infra 专题：[ai-infra](https://mavericreate.top/ai-infra/)（12 章）
- 已上线 L2 AI Agent 实战手册：[ai-agent](https://mavericreate.top/ai-agent/)（10 章）
- 已上线 L3 论文解读：[heterospec--explainer](https://mavericreate.top/heterospec--explainer/)（6 章，RefBound 主线）
- 长期演进路线图：[`docs/ai_explainer_roadmap.md`](./docs/ai_explainer_roadmap.md)

## 页面结构

1. **01 / 4 层现代 AI 交互知识星图（首屏直达）**：顶部含 4 阶段 AI 范式演进坐标条（标明涵盖范围）；星图支持路线高亮、光流启停与 `1× / 0.5×` 调速；点击任意节点从右侧滑出详情抽屉——已上线站可同步同域 `localStorage` 进度（`dl-foundations-completed-v1` / `llm-explainer-completed-v1` / `vlm-explainer-completed-v1` / `ai-infra-completed-v1` / `ai-agent-completed-v1` / `heterospec-completed-v1`），两项「延伸路标」分支提供站内衔接章节与站外一手资料，L3 槽位仅预留给 AI / 推理系统论文。
2. **02 / 推进里程碑**：记录 `Milestone 0` → `Milestone 7（主体完工）` 的上线状态与直达链接。
3. **03 / 现代 AI 大收敛范式（深度图解）**：含旧时代孤岛 vs 现代三段式流水线对比 SVG、三大支柱深度拆解（各配结构微图）以及 4 领域交互对照条（可一键跳回顶部星图并打开对应抽屉）。

## 本地运行与构建

```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages 部署

仓库内置 `.github/workflows/deploy.yml` 与 `vite.config.js` 的 `base: './'`，推送到 `main` 后自动构建并发布到 `https://mavericreate.top/ai/`。
