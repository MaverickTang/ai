import { useEffect } from 'react';
import { ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { MODULE_MAP } from '../data/portalData.js';

export default function ModuleDrawer({
  moduleId,
  onClose,
  onSelectModule,
  completedMap,
  progressSummary,
  onToggleChapter,
}) {
  const mod = moduleId ? MODULE_MAP[moduleId] : null;

  useEffect(() => {
    if (!mod) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mod, onClose]);

  if (!mod) return null;

  const doneSet = completedMap[mod.id] || new Set();
  const prog = progressSummary.byModule[mod.id];

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${mod.title} 详情`}
      onClick={onClose}
    >
      <aside className={`drawer-panel tone-${mod.tone}`} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div className="inspector-badges">
            <span className={`status-badge ${mod.status}`}>
              {mod.status === 'live'
                ? '● 已上线'
                : mod.status === 'slot'
                  ? '◌ 预留槽位'
                  : '○ 规划池'}
            </span>
            <span className="status-badge toned">{mod.layerCode}</span>
          </div>
          <button type="button" className="ctrl-btn" onClick={onClose} aria-label="关闭详情抽屉">
            <X size={14} />
            <span>关闭</span>
          </button>
        </div>

        <div className="drawer-body">
          <div>
            <h2 className="inspector-title">{mod.title}</h2>
            <div className="inspector-subpath">
              {mod.url ? mod.url : `规划路径：https://mavericreate.top${mod.subpath}`}
            </div>
          </div>

          <div className="inspector-actions">
            {mod.status === 'live' ? (
              <>
                <a
                  href={mod.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ctrl-btn primary"
                >
                  <span>进入专题站点</span>
                  <ExternalLink size={13} />
                </a>
                {mod.repoUrl && (
                  <a
                    href={mod.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ctrl-btn"
                  >
                    <span>GitHub 仓库</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="ctrl-btn primary"
                  onClick={() => onSelectModule('llm-explainer')}
                >
                  <span>先看已上线前置：LLM 底座</span>
                  <ArrowRight size={13} />
                </button>
                <a
                  href={MODULE_MAP['llm-explainer'].url}
                  target="_blank"
                  rel="noreferrer"
                  className="ctrl-btn"
                >
                  <span>打开 llm-explainer</span>
                  <ExternalLink size={13} />
                </a>
              </>
            )}
          </div>

          <p className="inspector-summary">{mod.summary}</p>

          <div className="inspector-bridge">
            <strong>衔接点：</strong>
            {mod.bridgePoint}
          </div>

          <div>
            <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
              <span>{mod.status === 'live' ? '实装章节（同域同步）' : '规划大纲'}</span>
              <span>
                {mod.status === 'live' && prog
                  ? `${prog.done} / ${prog.total} 已掌握`
                  : `${mod.chapters.length} 节`}
              </span>
            </div>

            {mod.status === 'live' && prog && (
              <div className="progress-track" style={{ marginBottom: 10 }}>
                <div className="progress-fill tone-fill" style={{ width: `${prog.pct}%` }} />
              </div>
            )}

            <div className="inspector-ch-list">
              {mod.chapters.map((ch) => {
                const isLive = mod.status === 'live';
                const isDone = isLive && doneSet.has(ch.id);

                return (
                  <div key={ch.id} className="inspector-ch-row">
                    {isLive ? (
                      <button
                        type="button"
                        className="ch-check-btn"
                        onClick={() => onToggleChapter(mod.id, ch.id)}
                        aria-pressed={isDone}
                      >
                        <span className={`ch-check-box ${isDone ? 'checked' : ''}`}>
                          {isDone && <Check size={11} strokeWidth={2.5} />}
                        </span>
                        <span className="ch-row-text">
                          <span className="ch-row-title">
                            <span className="ch-row-num">{ch.num}</span>
                            {ch.label}
                          </span>
                          {ch.desc && <span className="ch-row-desc">{ch.desc}</span>}
                        </span>
                      </button>
                    ) : (
                      <div className="ch-row-text">
                        <span className="ch-row-title">
                          <span className="ch-row-num">{ch.num}</span>
                          {ch.label}
                        </span>
                      </div>
                    )}

                    {isLive && ch.anchor && (
                      <a
                        href={`${mod.url}${ch.anchor}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ch-jump-link"
                      >
                        直达 ↗
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
              <span>核心知识点</span>
              <span>{mod.topics.length} 项</span>
            </div>
            <div className="topic-chips">
              {mod.topics.map((t) => (
                <span key={t} className="topic-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {(mod.prereqs.length > 0 || mod.unlocks.length > 0) && (
            <div className="rel-row">
              {mod.prereqs.length > 0 && (
                <div className="rel-group">
                  <span className="mono" style={{ fontSize: 11 }}>前置：</span>
                  {mod.prereqs.map((pid) => {
                    const pm = MODULE_MAP[pid];
                    return pm ? (
                      <button
                        key={pid}
                        type="button"
                        className="rel-chip"
                        onClick={() => onSelectModule(pid)}
                      >
                        <span>{pm.layer}</span>
                        <span>{pm.shortTitle}</span>
                      </button>
                    ) : null;
                  })}
                </div>
              )}
              {mod.unlocks.length > 0 && (
                <div className="rel-group">
                  <span className="mono" style={{ fontSize: 11 }}>下游：</span>
                  {mod.unlocks.map((uidItem) => {
                    const um = MODULE_MAP[uidItem];
                    return um ? (
                      <button
                        key={uidItem}
                        type="button"
                        className="rel-chip"
                        onClick={() => onSelectModule(uidItem)}
                      >
                        <span>{um.layer}</span>
                        <span>{um.shortTitle}</span>
                        <ArrowRight size={11} />
                      </button>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
