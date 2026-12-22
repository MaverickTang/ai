import { ExternalLink } from 'lucide-react';
import { MILESTONES } from '../data/portalData.js';

const URL_ENTRIES = [
  { path: 'mavericreate.top/', desc: '个人主页（独立仓库，零侵入）', status: '主站' },
  { path: 'mavericreate.top/ai/', desc: 'MaverickTang/ai · 学科总门户与知识星图', status: '当前' },
  { path: 'mavericreate.top/llm-explainer/', desc: 'L1 · 7 章通用 LLM 底座（含 AI Infra）', status: '已上线' },
  { path: 'mavericreate.top/heterospec--explainer/', desc: 'L3 · RefBound 论文 6 章交互解读', status: '已上线' },
  { path: 'mavericreate.top/vlm-explainer/', desc: 'L2 · 多模态与视觉篇（ViT / CLIP / DiT）', status: '规划' },
  { path: 'mavericreate.top/ai-systems/', desc: 'L2 · 推理系统与效率篇', status: '规划' },
  { path: 'mavericreate.top/rl-explainer/', desc: 'L2 · 强化学习与 GRPO 篇', status: '规划' },
  { path: 'mavericreate.top/dl-foundations/', desc: 'L0 · 深度学习地基（按需补齐）', status: '规划' },
];

export default function ArchitectureOverview() {
  return (
    <div className="arch-grid">
      <div className="arch-panel">
        <h3 className="arch-panel-title">双层混合 URL 架构 · 独立仓库零侵入</h3>
        <div className="url-tree">
          {URL_ENTRIES.map((row) => (
            <div key={row.path} className="url-row">
              <div className="url-row-top">
                <span className="url-path">{row.path}</span>
                <span
                  className={`status-badge ${
                    row.status === '已上线' ? 'live' : row.status === '当前' ? 'toned tone-hot' : ''
                  }`}
                >
                  {row.status}
                </span>
              </div>
              <span className="url-desc">{row.desc}</span>
            </div>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-subtle)' }}>
          GitHub Pages 绑定自定义域名后，账号下任意启用 Pages（Source 选 <code>GitHub Actions</code>）的独立仓库都会自动挂载到对应子路径下，无需改动个人主页仓库。
        </p>
      </div>

      <div className="arch-panel">
        <h3 className="arch-panel-title">分阶段推进里程碑</h3>
        <div className="milestone-list">
          {MILESTONES.map((ms) => (
            <div key={ms.phase} className="milestone-row">
              <div className="milestone-top">
                <span className="milestone-phase">{ms.phase}</span>
                <span
                  className={`status-badge ${
                    ms.status === 'done'
                      ? 'live'
                      : ms.status === 'current'
                        ? 'toned tone-hot'
                        : 'planned'
                  }`}
                >
                  {ms.statusLabel}
                </span>
              </div>
              <div className="milestone-title">
                {ms.url && ms.status === 'done' ? (
                  <a
                    href={ms.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    {ms.title} <ExternalLink size={12} style={{ color: 'var(--accent)' }} />
                  </a>
                ) : (
                  ms.title
                )}
              </div>
              <div className="milestone-detail">{ms.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
