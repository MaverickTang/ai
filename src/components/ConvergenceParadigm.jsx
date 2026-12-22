import { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CONVERGENCE_EXAMPLES, CONVERGENCE_PILLARS } from '../data/portalData.js';

export default function ConvergenceParadigm({ onLocateModule }) {
  const [activeExId, setActiveExId] = useState('llm');
  const activeEx =
    CONVERGENCE_EXAMPLES.find((ex) => ex.id === activeExId) || CONVERGENCE_EXAMPLES[0];

  return (
    <div className="conv-wrap">
      {/* Formula Banner */}
      <div className="conv-formula" aria-label="现代 AI 收敛主线">
        <span className="conv-term tone-q">万物皆 Token</span>
        <span className="conv-op">+</span>
        <span className="conv-term tone-k">Transformer 骨干</span>
        <span className="conv-op">+</span>
        <span className="conv-term tone-hot">预训练 / 后训练</span>
      </div>

      {/* 3 Pillars Grid */}
      <div className="conv-grid">
        {CONVERGENCE_PILLARS.map((pillar) => (
          <article key={pillar.id} className={`conv-card tone-${pillar.tone}`}>
            <div className="conv-card-bar" />
            <div className="conv-card-head">
              <span className="conv-num">{pillar.num}</span>
              <span className="conv-code">{pillar.code}</span>
            </div>
            <h3 className="conv-title">{pillar.title}</h3>
            <p className="conv-summary">{pillar.summary}</p>
            <ul className="conv-points">
              {pillar.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <p className="conv-takeaway">{pillar.takeaway}</p>
          </article>
        ))}
      </div>

      {/* Compact Cross-Domain Comparison Strip */}
      <div className={`conv-compare tone-${activeEx.tone}`}>
        <div className="conv-compare-head">
          <div className="conv-compare-meta">
            <span className="conv-compare-label">同一套公式，切换领域看映射：</span>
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
            <span>在星图定位：{activeEx.targetLabel}</span>
            <ArrowDownRight size={13} />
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
