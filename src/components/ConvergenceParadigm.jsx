import { useId, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONVERGENCE_EXAMPLES, CONVERGENCE_PILLARS } from '../data/portalData.js';

function ConvergenceOverviewSvg() {
  const uid = useId().replace(/:/g, '');
  const arrowMuted = `conv-muted-${uid}`;
  const arrowAccent = `conv-accent-${uid}`;

  return (
    <div className="conv-diagram-wrap">
      <svg
        className="conv-overview-svg"
        viewBox="0 0 960 278"
        role="img"
        aria-label="过去各模态孤岛架构与现代 AI 三段式大收敛架构对比图"
      >
        <defs>
          <marker id={arrowMuted} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="rgba(255,255,255,0.28)" />
          </marker>
          <marker id={arrowAccent} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#d4735e" />
          </marker>
        </defs>

        {/* Top band: Legacy fragmented silos */}
        <rect x="14" y="12" width="932" height="92" fill="rgba(255,255,255,0.014)" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 3" />
        <text x="28" y="32" fill="#6c6a66" fontSize="10.5" fontFamily="var(--font-mono)" letterSpacing="0.1em">
          PAST · 各模态孤岛（特征、网络、训练目标互不通用）
        </text>

        {[
          { x: 28, inText: '文本 / 词袋', net: 'RNN / LSTM' },
          { x: 256, inText: '图像 / 像素', net: '专用 CNN' },
          { x: 484, inText: '音频 / 梅尔谱', net: '声学网络' },
          { x: 712, inText: '控制 / 状态', net: '手工规则 / RL' },
        ].map((item) => (
          <g key={item.inText}>
            <rect x={item.x} y="46" width="92" height="44" fill="#121214" stroke="rgba(255,255,255,0.12)" />
            <text x={item.x + 46} y="72" textAnchor="middle" fill="#a19f9a" fontSize="11.5">
              {item.inText}
            </text>
            <line
              x1={item.x + 92}
              y1="68"
              x2={item.x + 114}
              y2="68"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              markerEnd={`url(#${arrowMuted})`}
            />
            <rect x={item.x + 116} y="46" width="102" height="44" fill="#121214" stroke="rgba(255,255,255,0.12)" />
            <text x={item.x + 167} y="72" textAnchor="middle" fill="#6c6a66" fontSize="11.5" fontFamily="var(--font-mono)">
              {item.net}
            </text>
          </g>
        ))}

        {/* Transition label */}
        <text x="480" y="122" textAnchor="middle" fill="#d4735e" fontSize="10.5" fontFamily="var(--font-mono)" letterSpacing="0.08em">
          ↓ 正在收敛为同一套三段式流水线 ↓
        </text>

        {/* Bottom band: Modern unified pipeline */}
        <rect x="14" y="132" width="932" height="134" fill="rgba(212,115,94,0.02)" stroke="rgba(255,255,255,0.12)" />
        <text x="28" y="152" fill="#d4735e" fontSize="10.5" fontFamily="var(--font-mono)" letterSpacing="0.1em">
          NOW · 现代 AI 大收敛范式
        </text>

        {/* Column 1: Modalities */}
        {[
          { y: 164, label: '文本 · BPE' },
          { y: 190, label: '图像 · Patch / VAE' },
          { y: 216, label: '音频 · Codec' },
          { y: 242, label: '动作 · 离散分桶' },
        ].map((m) => (
          <g key={m.label}>
            <rect x="28" y={m.y} width="144" height="20" fill="#121214" stroke="rgba(122,179,248,0.34)" />
            <text x="100" y={m.y + 13.5} textAnchor="middle" fill="#f2efe9" fontSize="10.5" fontFamily="var(--font-mono)">
              {m.label}
            </text>
            <path
              d={`M 172 ${m.y + 10} C 204 ${m.y + 10}, 198 212, 224 212`}
              fill="none"
              stroke="rgba(122,179,248,0.45)"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* Stage 1: Unified Token Matrix */}
        <rect x="226" y="170" width="168" height="84" fill="rgba(122,179,248,0.1)" stroke="rgba(122,179,248,0.45)" />
        <text x="310" y="191" textAnchor="middle" fill="#7ab3f8" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="0.08em">
          01 / 万物皆 TOKEN
        </text>
        <text x="310" y="213" textAnchor="middle" fill="#f2efe9" fontSize="13.5" fontWeight="500">
          统一 [N, d] 序列
        </text>
        <text x="310" y="234" textAnchor="middle" fill="#a19f9a" fontSize="10.5">
          可上下 Concat 跨模态对齐
        </text>

        <line x1="394" y1="212" x2="434" y2="212" stroke="#d4735e" strokeWidth="1.6" markerEnd={`url(#${arrowAccent})`} />

        {/* Stage 2: Transformer Backbone */}
        <rect x="436" y="170" width="224" height="84" fill="rgba(82,209,160,0.09)" stroke="rgba(82,209,160,0.45)" />
        <text x="548" y="191" textAnchor="middle" fill="#52d1a0" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="0.08em">
          02 / TRANSFORMER 骨干
        </text>
        <text x="548" y="213" textAnchor="middle" fill="#f2efe9" fontSize="13.5" fontWeight="500">
          Attention + FFN 积木
        </text>
        <text x="548" y="234" textAnchor="middle" fill="#a19f9a" fontSize="10.5">
          拧掩码 · 拧稀疏 · 抠搬运墙
        </text>

        <line x1="660" y1="212" x2="700" y2="212" stroke="#d4735e" strokeWidth="1.6" markerEnd={`url(#${arrowAccent})`} />

        {/* Stage 3: Pretrain + Posttrain */}
        <rect x="702" y="170" width="230" height="84" fill="rgba(212,115,94,0.11)" stroke="rgba(212,115,94,0.48)" />
        <text x="817" y="191" textAnchor="middle" fill="#d4735e" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="0.08em">
          03 / 预训练 + 后训练
        </text>
        <text x="817" y="213" textAnchor="middle" fill="#f2efe9" fontSize="13.5" fontWeight="500">
          世界知识 → 推理与对齐
        </text>
        <text x="817" y="234" textAnchor="middle" fill="#a19f9a" fontSize="10.5">
          Pretrain → SFT → GRPO / Agent
        </text>
      </svg>
    </div>
  );
}

function TokenMatrixMini() {
  const rows = [
    { tag: 'TXT', cls: 'tone-q', kind: '离散 BPE', cells: ['t₁', 't₂', 't₃', '…'] },
    { tag: 'IMG', cls: 'tone-w', kind: '连续 Patch', cells: ['p₁', 'p₂', 'p₃', '…'] },
    { tag: 'AUD', cls: 'tone-kv', kind: '离散 Codec', cells: ['a₁', 'a₂', 'a₃', '…'] },
    { tag: 'ACT', cls: 'tone-v', kind: '动作分桶', cells: ['u₁', 'u₂', 'u₃', '…'] },
  ];
  return (
    <div className="mini-diagram">
      <div className="mini-diagram-title">统一矩阵形状 [N 行 Token × d 维特征]</div>
      <div className="token-matrix">
        {rows.map((r) => (
          <div key={r.tag} className={`token-row ${r.cls}`}>
            <span className="token-row-tag">{r.tag}</span>
            <div className="token-row-cells">
              {r.cells.map((c) => (
                <span key={c} className="token-cell">
                  {c}
                </span>
              ))}
            </div>
            <span className="token-row-kind">{r.kind}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransformerBlockMini() {
  return (
    <div className="mini-diagram">
      <div className="mini-diagram-title">单个 Block 内分工与 3 个演进旋钮</div>
      <div className="tf-flow">
        <div className="tf-node tone-q">
          <span className="tf-node-name">RMSNorm → Self-Attention</span>
          <span className="tf-knob">旋钮 A：因果掩码 / 双向 / 分块 Flash</span>
        </div>
        <div className="tf-res">+ 残差直连（跨位置汇总完毕）</div>
        <div className="tf-node tone-k">
          <span className="tf-node-name">RMSNorm → FFN / MoE</span>
          <span className="tf-knob">旋钮 B：稠密 MLP vs 稀疏路由专家</span>
        </div>
        <div className="tf-res">+ 残差直连（逐位置变换完毕）</div>
        <div className="tf-hw tone-hot">
          <span>旋钮 C · 硬件搬运墙：HBM → SRAM</span>
          <span className="mono">INT4 · KV Cache · 投机解码</span>
        </div>
      </div>
    </div>
  );
}

function TrainingLadderMini() {
  const steps = [
    { code: 'STAGE 1', name: '预训练 Pre-training', desc: '海量自监督，压缩世界知识', tone: 'q' },
    { code: 'STAGE 2', name: 'SFT 指令微调', desc: '学会问答格式与任务礼仪', tone: 'k' },
    { code: 'STAGE 3', name: 'RLHF / DPO / GRPO', desc: '偏好对齐与长思维链涌现', tone: 'v' },
    { code: 'STAGE 4', name: 'RAG / MCP / Agent', desc: '外挂检索与工具执行闭环', tone: 'hot' },
  ];
  return (
    <div className="mini-diagram">
      <div className="mini-diagram-title">能力养成的四级阶梯</div>
      <div className="train-ladder">
        {steps.map((s) => (
          <div key={s.code} className={`ladder-step tone-${s.tone}`}>
            <span className="ladder-code">{s.code}</span>
            <div className="ladder-text">
              <strong>{s.name}</strong>
              <span>{s.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const PILLAR_MINI = {
  token: TokenMatrixMini,
  backbone: TransformerBlockMini,
  training: TrainingLadderMini,
};

export default function ConvergenceParadigm({ onLocateModule }) {
  const [activeExId, setActiveExId] = useState('llm');
  const activeEx =
    CONVERGENCE_EXAMPLES.find((ex) => ex.id === activeExId) || CONVERGENCE_EXAMPLES[0];

  return (
    <div className="conv-wrap">
      {/* Legacy vs Modern SVG Overview */}
      <ConvergenceOverviewSvg />

      {/* 3 Deep-Dive Pillar Bands */}
      <div className="conv-bands">
        {CONVERGENCE_PILLARS.map((pillar) => {
          const MiniVisual = PILLAR_MINI[pillar.id];
          return (
            <article key={pillar.id} id={`pillar-${pillar.id}`} className={`conv-band tone-${pillar.tone}`}>
              <div className="conv-band-left">
                <div className="conv-card-head">
                  <span className="conv-num">{pillar.num}</span>
                  <span className="conv-code">{pillar.code}</span>
                </div>
                <h3 className="conv-title">{pillar.title}</h3>
                <p className="conv-summary">{pillar.summary}</p>
                <div className="conv-detail-list">
                  {pillar.details.map((d) => (
                    <div key={d.label} className="conv-detail-item">
                      <strong>{d.label}：</strong>
                      <span>{d.text}</span>
                    </div>
                  ))}
                </div>
                <p className="conv-takeaway">{pillar.takeaway}</p>
              </div>

              <div className="conv-band-right">
                <MiniVisual />
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Cross-Domain Mapping Strip */}
      <div className={`conv-compare tone-${activeEx.tone}`}>
        <div className="conv-compare-head">
          <div className="conv-compare-meta">
            <span className="conv-compare-label">换个领域看同一套公式：</span>
            <div className="conv-tabs" role="tablist" aria-label="切换领域示例">
              {CONVERGENCE_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  role="tab"
                  aria-selected={activeExId === ex.id}
                  className={`capsule-btn toned tone-${ex.tone} ${activeExId === ex.id ? 'active' : ''}`}
                  onClick={() => setActiveExId(ex.id)}
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="ctrl-btn primary"
            onClick={() => onLocateModule(activeEx.targetModuleId)}
          >
            <span>在星图打开：{activeEx.targetLabel}</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        <div className="conv-flow" aria-live="polite">
          <div className="conv-flow-cell tone-q">
            <span className="conv-flow-tag">01 / TOKEN 化</span>
            <p>{activeEx.tokenStep}</p>
          </div>
          <span className="conv-flow-arrow" aria-hidden="true">
            <ArrowRight size={14} />
          </span>
          <div className="conv-flow-cell tone-k">
            <span className="conv-flow-tag">02 / 骨干与算子</span>
            <p>{activeEx.backboneStep}</p>
          </div>
          <span className="conv-flow-arrow" aria-hidden="true">
            <ArrowRight size={14} />
          </span>
          <div className="conv-flow-cell tone-hot">
            <span className="conv-flow-tag">03 / 训练与对齐</span>
            <p>{activeEx.trainingStep}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
