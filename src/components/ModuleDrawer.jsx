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

  const isSignpost = mod.status === 'signpost';
  const isSlot = mod.status === 'slot';
  const bridgeTargetId = isSlot
    ? 'heterospec'
    : mod.id === 'arch-evolution'
      ? 'ai-infra'
      : mod.id === 'rl-explainer'
        ? 'ai-agent'
        : 'llm-explainer';
  const bridgeTargetMod = MODULE_MAP[bridgeTargetId];

  const subpathText = mod.url
    ? mod.url
    : isSignpost
      ? '不计划单开交互站 · 为主攻 LLM 读者保留方向路标'
      : '仅预留给 AI / 推理系统论文：https://mavericreate.top/<paper-slug>/';

  const outlineHeading =
    mod.status === 'live'
      ? '实装章节（同域同步）'
      : isSignpost
        ? '建议延伸方向'
        : '预留定位';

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
                : isSignpost
                  ? '↗ 延伸路标'
                  : '◌ 预留槽位'}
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
            <div className="inspector-subpath">{subpathText}</div>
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
                  onClick={() => onSelectModule(bridgeTargetId)}
                >
                  <span>
                    {isSlot
                      ? `先看已上线论文站：${bridgeTargetMod.shortTitle.replace(/（.*）/, '')}`
                      : `先看已上线衔接：${bridgeTargetMod.shortTitle}`}
                  </span>
                  <ArrowRight size={13} />
                </button>
                <a
                  href={bridgeTargetMod.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ctrl-btn"
                >
                  <span>打开 {bridgeTargetMod.subtitle}</span>
                  <ExternalLink size={13} />
                </a>
              </>
            )}
          </div>

          <p className="inspector-summary">{mod.summary}</p>

          {mod.authorNote && (
            <div className="inspector-note">
              <strong>定位说明：</strong>
              {mod.authorNote}
            </div>
          )}

          <div className="inspector-bridge">
            <strong>衔接点：</strong>
            {mod.bridgePoint}
          </div>

          {mod.coveredInSite && mod.coveredInSite.length > 0 && (
            <div>
              <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
                <span>本站已覆盖的衔接点</span>
                <span>{mod.coveredInSite.length} 处</span>
              </div>
              <div className="covered-list">
                {mod.coveredInSite.map((item) => {
                  const targetMod = MODULE_MAP[item.moduleId];
                  const href = targetMod?.url ? `${targetMod.url}${item.anchor || ''}` : null;
                  return (
                    <div key={`${item.moduleId}-${item.anchor}`} className="covered-row">
                      <div className="ch-row-text">
                        <span className="ch-row-title">{item.label}</span>
                        {item.desc && <span className="ch-row-desc">{item.desc}</span>}
                      </div>
                      {href && (
                        <a
                          href={href}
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
          )}

          <div>
            <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
              <span>{outlineHeading}</span>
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

          {mod.furtherReading && mod.furtherReading.length > 0 && (
            <div>
              <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
                <span>推荐站外一手资料</span>
                <span>{mod.furtherReading.length} 篇</span>
              </div>
              <div className="reading-list">
                {mod.furtherReading.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="reading-row"
                  >
                    <div className="ch-row-text">
                      <span className="reading-title">{item.title}</span>
                      <span className="ch-row-desc">{item.note}</span>
                    </div>
                    <ExternalLink size={12} className="reading-icon" />
                  </a>
                ))}
              </div>
            </div>
          )}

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
