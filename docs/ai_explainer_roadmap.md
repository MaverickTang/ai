# Mavericreate AI 交互图解系列 · 长期演进路线图

> 这份文档用于指导 `llm-explainer` 从单一 LLM 科普站，逐步演化为覆盖整个人工智能学科（以及个人前沿论文解读）的交互式静态网站系列，并全程保持与个人主页 [mavericreate.top](https://mavericreate.top/) 的风格衔接与零侵入共存。

---

## 1. 愿景与核心原则

1. **第一目标：用中文彻底看懂原理**
   - 优先保证零基础读者（包括自己复习时）能通过**生活类比 + 交互式分步动画 + 可算小矩阵/公式**真正理解底层逻辑。
   - 未来如需补充英文版（例如便于国际同行阅读论文站），再引入轻量 i18n；当下开发阶段保持文案集中管理，不提前背负多语言工程负担。
2. **风格完全对齐个人主页（Obsidian Editorial Dark）**
   - 统一采用个人主页 [mavericreate.top](https://mavericreate.top/) 的**曜石暗黑极简出版风**：背景 `#0b0b0c`、卡片 `#121214`、暖骨白正文 `#f2efe9`、陶土珊瑚强调色 `#d4735e`、`1px` 细线边框、直角容器 + 胶囊交互控件、零阴影。
   - 教学可视化层在暗黑底座上使用低饱和度深色适配的 7 组语义色变量，既清晰区分 Q/K/V/Attention/KV Cache，又不破坏主站克制沉静的学术与摄影质感。
3. **可持续节奏，不追求一步到位**
   - 不试图一次性搭建庞大工程，而是采用**“完成一个、点亮一个”**的节奏：先优先上线 **HeteroSpec 论文解读站**，之后每学透一个 AI 子方向就在 GitHub 上新增或更新一个专题，形成长期高质量的公开产出与学习记录。

---

## 2. 站点架构与 URL 规划（双层混合架构）

GitHub Pages 绑定自定义域名 `mavericreate.top` 后，账号下任意启用 Pages 的独立仓库都会自动挂载到 `https://mavericreate.top/<仓库名>/` 子路径下，**完全不需要修改个人主页仓库**。

```mermaid
flowchart TD
    Home["https://mavericreate.top/\n个人主页（保持独立，仅可选增加入口）"]

    subgraph Layer1["第一层 · 现代 AI 核心科普体系（6 站 49 章主体完工）"]
        Hub["/ai/\nMaverickTang/ai\n现代 AI 交互知识星图（总门户）"]
        LLM["/llm-explainer/\nMaverickTang/llm-explainer\n✅ 7 章通用 LLM 底座（已完成）"]
        VLM["/vlm-explainer/\n✅ 6 章多模态与视觉（已上线）"]
        RL["RL 与 GRPO 推理\n↗ 延伸路标（不单开站）"]
        Sys["/ai-infra/\n✅ 12 章 AI Infra 交互指南（已上线）"]
        Agent["/ai-agent/\n✅ 10 章 AI Agent 实战手册（已上线）"]
        Found["/dl-foundations/\n✅ 8 章 L0 深度学习地基（已上线）"]
    end

    subgraph Layer2["第二层 · 个人 AI / 推理系统论文站（独立仓库）"]
        HS["/heterospec--explainer/\nMaverickTang/heterospec--explainer\n✅ HeteroSpec 论文交互解读（已上线）"]
        FuturePaper["/paper-next/\n仅预留给 AI / 推理系统论文"]
    end

    Home --> Hub
    Home --> HS
    Hub --> Found
    Hub --> LLM
    Hub --> VLM
    Hub --> RL
    Hub --> Sys
    Hub --> Agent
    Sys -. "前沿论文延伸" .-> HS
    Hub -. "科研专题" .-> FuturePaper
```

### 为什么采用“双层混合”结构？
- **通用科普汇总在 `/ai/`**：读者可以从总入口按依赖关系循序渐进浏览整个人工智能学科地图；前期每个专题独立建仓库，后期如专题超过 3～4 个，可再抽离共享 UI 模板包。
- **个人论文（如 `/heterospec/`）独立建仓库**：链接简洁干净（`https://mavericreate.top/heterospec/`），可以直接附在论文 GitHub README、个人主页 Research 列表或发给审稿人/合作者，不会和科普站耦合。

---

## 3. AI 全学科交互知识树（4 层演进地图）

现代 AI 正在向 **“万事万物皆 Token + Transformer 骨干 + 预训练/后训练”** 收敛。现有的 `llm-explainer` 正好位于学科最核心的 **L1 主干**位置，后续所有新内容都可以精准挂载在它的某个节点后面：

```mermaid
flowchart LR
    L0["L0 通用地基\n反向传播 / 优化器 / CNN / RNN"] --> L1["L1 核心主干 ✅\nLLM 6 章（llm-explainer）"]
    L1 --> VLM["L2 多模态与视觉\nViT / CLIP / VLM / DiT"]
    L1 --> SYS["L2 推理系统与效率\n量化 / FlashAttention / 投机解码"]
    L1 --> ARCH["L2 架构演进\nMoE / 长上下文 / Mamba"]
    L1 --> RL["L2 强化学习与决策\nPPO / DPO / GRPO / 推理涌现"]
    L1 --> AGENT["L2 Agent 与具身智能\nMCP / Multi-Agent / VLA"]
    SYS --> HS["L3 论文解读 🔜\nHeteroSpec"]
```

| 层级 | 模块 / 方向 | 核心知识点清单 | 与 `llm-explainer` 的衔接点 | 状态 |
|---|---|---|---|---|
| **L0 通用地基** | `dl-foundations` | 线性代数（`Z=XWᵀ` / 点积 / 广播）、概率论（高斯 / MLE / KL）、微积分（梯度 / 链式法则）、感知器与 MLP 折纸、计算图反传与优化器、ResNet 残差高速路、RNN/GRU/LSTM、CNN 滑窗卷积与池化 | 补全第 1 章之前的数学直觉与经典网络演进，为视觉篇 CNN → ViT 对比铺路 | ✅ 已上线 |
| **L1 核心主干** | `llm-explainer` | ① 神经元与矩阵乘法 → ② 分词与 RoPE → ③ Self-Attention 与因果掩码 → ④ RMSNorm/残差/FFN/LM Head → ⑤ Prefill/Decode、KV Cache 与 EOS 停机 → ⑥ 预训练/SFT/RLHF/RAG/CoT | 全系列共用底座与设计范本 | ✅ 已完成 |
| **L2 多模态与视觉** | `vlm-explainer` | CNN 感受野 → ViT（图像切 Patch = Token，去掉因果掩码）→ CLIP/SigLIP 图文对齐 → VLM（ViT + Projector + LLM）→ Diffusion 与 DiT 去噪 → Unified Any-to-Any 自回归统一 | 直接复用第 2 章向量空间、第 3/4 章 Transformer Block | ✅ 已上线 |
| **L2 AI Infra 专题** | `ai-infra` | 12 章量化分析与系统设计：Roofline、KV 膨胀、能耗墙、算子融合、超节点与网络、分布式推训、沙箱调度与端边云协同 | 紧接第 5 章 KV Cache 与第 7 章带宽瓶颈 | ✅ 已上线 |
| **L2 架构演进** | 长上下文与稀疏化 | MoE 混合专家（稀疏 FFN Router）、RoPE 外推与 Ring Attention、Linear Attention / Mamba（SSM） | 紧接第 2–4 章；核心访存与稀疏直觉已在 `ai-infra` 第 2/6/9/10 章拆解，站外提供一手论文路标 | ↗ 延伸路标（不单开站） |
| **L2 强化学习与决策** | `rl-explainer` | MDP、价值函数 / Q-Learning、Policy Gradient → PPO / DPO / GRPO（打通 AlphaGo、机器人与 DeepSeek-R1 长思维链涌现） | 紧接第 6 章 RLHF 与 CoT；后训练选型、RLVP 与 GRPO 算力账已在 `ai-agent` 第 8 章及 `ai-infra` 第 3/10 章覆盖 | ↗ 延伸路标（不单开站） |
| **L2 Agent 与具身** | `ai-agent` | 10 章交互式实战手册：Harness、上下文工程、混合检索与文件系统记忆、MCP、Coding Agent、交互扩展、评估、后训练、持续进化与多 Agent 协作 | 紧接第 6 章 RAG 与工具调用，呼应多模态视觉、AI Infra 与 RL | ✅ 已上线 |
| **L3 论文解读** | `heterospec` 等 | 仅面向现代大模型、多模态与 AI 推理系统论文（IC、类脑与 BCI 方向另建独立站点，不混入本星图） | 挂载于个人主页与 L2 推理系统之下 | ✅ `HeteroSpec` 已上线 |

---

## 4. 工程规范与新站复刻 Checklist

### 4.1 系列视觉与导航规范（提取自 `mavericreate.top` 主站）
- **统一技术栈**：`React 18` + `Vite 6` + `lucide-react` + 原生 CSS 变量（100% 纯静态、无后端、系统字体平滑回退，无必须联网的外部依赖）。
- **主站核心视觉语言（Obsidian Editorial Dark）**：
  - **基底与层级**：主背景 `--bg: #0b0b0c`、卡片表面 `--surface: #121214`、交互画布/阶段底色 `--surface-stage: #0f0f11`、弱化块 `--surface-muted: #17171a`。
  - **细线边框与零阴影**：常规分割线 `--border: rgba(255, 255, 255, 0.09)`、悬停线 `--border-hover: rgba(255, 255, 255, 0.24)`；**主界面不使用 `box-shadow`**，完全依赖 `1px` 细线与表面色阶拉开层次。
  - **文字层级**：主标题与正文 `--ink: #f2efe9`（暖骨白）、次要正文与导航 `--ink-muted: #a19f9a`（暖石灰）、微标签与元数据 `--ink-subtle: #6c6a66`（暖灰）。
  - **单一签名强调色**：`--accent: #d4735e`（陶土珊瑚），仅用于 eyebrow/实时光流呼吸点（`6px`）、引用框左侧 `2px` 竖条、激活态胶囊边框与 `rgba(212, 115, 94, 0.12)` 淡底、mono 章节标签与悬停箭头。
  - **几何语言**：大容器（顶栏/章节卡片/引用框/流程图画布）使用**锐利直角（`0px`）**；模式切换/筛选/步骤胶囊与徽章使用**全圆角胶囊（`999px`）**；微按钮与矩阵格使用**小圆角（`4px`）**。
  - **字体排版**：无衬线 `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`（标题 `font-weight: 500`、负字距 `-0.02em ~ -0.03em`，正文 `line-height: 1.72`）；等宽 `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`（大写微标签 `0.72–0.75rem`、`letter-spacing: 0.12em–0.14em`，如 `01 / NEURAL BASICS`）。
- **粘性顶栏与页脚规范**：
  - **顶栏**：高 `64px`（移动端 `58px`），半透明毛玻璃 `rgba(11, 11, 12, 0.84)` + `backdrop-filter: blur(12px)` + 底部 `1px` 细线；左侧 `Remus Tang / <专题名>`（点击品牌返回 `https://mavericreate.top/`），右侧 `Home ↗`、`Blog ↗`、`GitHub ↗` 与等宽胶囊工具按钮（如 `术语速查`）。
  - **页脚**：单行极简排版，左侧 `Remus (Haotian) Tang · 专题中文名`，右侧横排链接 `Home` / `Blog` / `GitHub`。
- **暗黑底座适配后的全局语义色彩变量（全系列保持一致，降低读者切换成本）**：

| 语义角色 | 主色 / 暗色底 / 暗色边 | 含义 |
|---|---|---|
| Query / 输入行 | `--q-color` (`#7ab3f8`) / `rgba(122,179,248,0.12)` / `rgba(122,179,248,0.34)` | 查询向量、输入矩阵行、验证行 |
| Key 索引键 | `--k-color` (`#52d1a0`) / `rgba(82,209,160,0.11)` / `rgba(82,209,160,0.34)` | Attention 中的 Key |
| Value / 权重参数 | `--v-color` (`#eab354`) / `rgba(234,179,84,0.11)` / `rgba(234,179,84,0.34)` | Value、训练权重参数 |
| 概率 / 热力图 | `--w-color` (`#b497f8`) / `rgba(180,151,248,0.12)` / `rgba(180,151,248,0.36)` | 注意力权重、概率分布 |
| KV Cache / 命中 | `--kv-color` (`#4fd1c5`) / `rgba(79,209,197,0.11)` / `rgba(79,209,197,0.34)` | 历史缓存槽位、已完成/复用 |
| 瓶颈 / 裁剪 / 拒绝 | `--hot-color` (`#d4735e`) / `rgba(212,115,94,0.13)` / `rgba(212,115,94,0.40)` | 带宽瓶颈、被拒 Token、丢弃/报错（与主站陶土色统一） |
| 正确 / 收益 | `--ok-color` (`#63d48c`) / `rgba(99,212,140,0.11)` / `rgba(99,212,140,0.34)` | 接受命中、加速收益、掌握标记 |

- **共享组件抽离时机**：目前 1～2 个站点时直接复制基础组件即可（灵活度高）；当专题数量超过 **3～4 个**后，再抽离为统一模板仓库或 Monorepo（如 `ai-explainer-kit`），复用 `index.css`、`StepControls`、`PipelineMap`、`MathDeepDive`、`ChapterQuiz`、`GlossaryModal`。

### 4.2 交互与代码避坑清单
- **相对路径配置**：`vite.config.js` 必须保留 `base: './'`，确保任意 GitHub Pages 子路径正常加载资源。
- **SVG 唯一 ID**：同一页面存在多个 SVG（如首页总图 + 各章内嵌总图）时，`<marker id>` 必须使用 React `useId()` 生成，避免冲突失效。
- **矩阵方向严格忠实数学**：例如 `[1, 3]` 必须渲染为 **1 行 3 列** 横向量，而不是 3 行 1 列；宽矩阵外层加横向滚动容器防止窄屏裁切。
- **状态副作用安全**：自动推进或触发 `onStepVisited` 时放在 `useEffect` 中，不在 `setState(prev => ...)` 更新器内直接调用父组件 setState。
- **动画克制清晰**：优先在**全局总流程图**上展示端到端顺序光流，避免无意义的局部卡片边框闪烁；支持 `暂停光流 / 播放光流`、`1× / 0.5×` 播放速度，并适配 `prefers-reduced-motion`。
- **发版前必查**：`npm run build` 0 警告/0 错误 + 桌面端（`1280×800`）与移动端（`390×844`）真实浏览器走查（0 控制台报错、0 横向溢出）。

---

## 5. Git (SSH) 与 GitHub Pages 部署标准流程

> [!WARNING]
> **白屏高发坑位（已在 `llm-explainer` 首次部署时实测遇到）**：
> 如果仓库 **Settings → Pages → Build and deployment → Source** 仍停留在默认的 `Deploy from a branch (main)`，GitHub Pages 会直接提供未构建的源码 `index.html`，浏览器请求 `/src/main.jsx` 返回 `404` 导致**整页白屏**。**每个新仓库都必须把 Source 切换为 `GitHub Actions`！**

每次新建专题仓库的标准命令（统一使用 SSH）：

```bash
# 1. 本地初始化并提交（确保包含 .gitignore 与 .github/workflows/deploy.yml）
git init -b main
git add .
git commit -m "feat: initial interactive explainer"

# 2. 通过 SSH 关联并推送到 GitHub
git remote add origin git@github.com:MaverickTang/<repo-name>.git
git push -u origin main
```

3. 打开 GitHub 仓库 → **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 进入 **Actions** 标签页确认 workflow 执行变绿（首次切换后若未自动触发，点击 **Run workflow** 手动运行一次）。
5. 访问 `https://mavericreate.top/<repo-name>/` 并硬刷新（`Cmd + Shift + R`）验证。

---

## 6. 分阶段推进里程碑

| 阶段 | 目标 | 交付物 | 状态 |
|---|---|---|---|
| **Milestone 0** | 修复 `llm-explainer` 线上白屏 | 在仓库设置中将 Pages Source 切换为 `GitHub Actions` 并重跑 workflow，确认 `https://mavericreate.top/llm-explainer/` 正常访问（已扩展至 7 章，含 AI Infra 硬件篇） | ✅ 已上线 |
| **Milestone 1** | **HeteroSpec 论文解读站**（近期重点） | 新建独立仓库 `MaverickTang/heterospec--explainer`（`https://mavericreate.top/heterospec--explainer/`）：6 章拆解 RefBound 主线、Split-K 切点、H/P/F/O 调度定理、J9 最长前缀、整机验证与 `w=2` 盈亏线 | ✅ 已上线 |
| **Milestone 2** | **AI 学科总门户 `/ai/`** | 新建 `MaverickTang/ai`（`https://mavericreate.top/ai/`），上线可点击的 4 层 AI 知识星图、同域 `localStorage` 学习进度汇总与专题目录；已将本规划文档迁入 `docs/` | ✅ 已上线 |
| **Milestone 3** | **L0 深度学习地基站 `dl-foundations`** | 新建独立仓库 `MaverickTang/dl-foundations`（`https://mavericreate.top/dl-foundations/`）：8 章交互动画与微步训练拆解，覆盖数学基础、MLP、反传与优化器、ResNet、RNN/GRU/LSTM 与 CNN | ✅ 已上线 |
| **Milestone 4** | **L2 多模态与视觉站 `vlm-explainer`** | 新建独立仓库 `MaverickTang/vlm-explainer`（`https://mavericreate.top/vlm-explainer/`）：6 章交互图解与真实 PyTorch 迷你权重推理 + KaTeX 逐步公式链，覆盖 ViT、CLIP/SigLIP、VLM、Latent Diffusion、DiT/Flow 与 Any-to-Any/VLA | ✅ 已上线 |
| **Milestone 5** | **L2 AI Infra 专题站 `ai-infra`** | 新建独立仓库 `MaverickTang/ai-infra`（`https://mavericreate.top/ai-infra/`）：12 章交互实验与离线 KaTeX 逐步公式链（281 条公式审计全过），覆盖 Roofline、芯片能耗、算子、超节点、网络、分布式推训、沙箱调度与端边云协同 | ✅ 已上线 |
| **Milestone 6** | **L2 AI Agent 实战手册 `ai-agent`** | 新建独立仓库 `MaverickTang/ai-agent`（`https://mavericreate.top/ai-agent/`）：10 章交互式实战手册（基于《深入理解 AI Agent》），以原理对照表、流程图案例与「踩坑→技巧→原理」贯穿 Harness、上下文工程、记忆检索、MCP、Coding Agent、评估、后训练、持续进化与多 Agent 协作 | ✅ 已上线 |
| **Milestone 7 · 阶段收官** | **现代 AI 核心星图 6 站完工，边界分支转为延伸路标** | L0 地基 → L1 LLM 底座 → L2 视觉 / AI Infra / Agent → L3 HeteroSpec 共 6 站 49 章全部上线；门户收窄口径并加入 4 阶段 AI 范式演进坐标条，长上下文架构与强化学习推理改为「延伸路标」（附站内衔接与站外一手论文），IC / 类脑 / BCI 专题明确另建独立站点 | ✅ 主体完工 |

---

## 7. 后续可随时扩展的备忘
- 当需要把某个高价值专题（如 `HeteroSpec`）推广给国际读者时，再基于稳定的中文版结构抽离 `data/en.js` 与 `data/zh.js` 做中/英双语切换开关。
- 所有独立仓库的 `README.md` 均建议链接回 `https://mavericreate.top/ai/` 与 `https://mavericreate.top/llm-explainer/`，形成互相导流的个人技术与科普矩阵。
