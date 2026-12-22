import { ArrowRight, Compass } from 'lucide-react';
import { LEARNING_PATHS } from '../data/portalData.js';

export default function LearningPathways({ activePathId, onActivatePath }) {
  const routes = LEARNING_PATHS.filter((p) => p.id !== 'all');

  return (
    <div className="pathways-grid">
      {routes.map((route) => {
        const isActive = activePathId === route.id;
        return (
          <article
            key={route.id}
            className={`pathway-card tone-${route.tone} ${isActive ? 'active' : ''}`}
          >
            <div className="pathway-top">
              <span className="status-badge toned">{route.statusText}</span>
              <span className="pathway-eta">{route.eta}</span>
            </div>

            <h3 className="pathway-title">{route.label}</h3>
            <p className="pathway-desc">{route.shortDesc}</p>

            <div className="pathway-steps">
              {route.steps.map((step, idx) => (
                <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span className="pathway-step-chip">{step}</span>
                  {idx < route.steps.length - 1 && <span className="pathway-step-arrow">→</span>}
                </span>
              ))}
            </div>

            <div className="pathway-foot">
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-subtle)' }}>
                高亮 {route.nodes.length} 个星图节点
              </span>
              <button
                type="button"
                className={`ctrl-btn ${isActive ? 'active' : ''}`}
                onClick={() => onActivatePath(route.id, route.recommendedModule)}
              >
                <Compass size={13} />
                <span>{isActive ? '已在星图高亮' : '在星图高亮路线'}</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
