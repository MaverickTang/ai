import { useState } from 'react';
import { Check, ExternalLink, RotateCcw } from 'lucide-react';
import { MODULES } from '../data/portalData.js';
import { HETEROSPEC_KEY, LLM_KEY } from '../utils/progressStore.js';

export default function ProgressTracker({
  completedMap,
  progressSummary,
  onToggleChapter,
  onResetAll,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const liveModules = MODULES.filter((m) => m.status === 'live');

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    onResetAll();
    setConfirmReset(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="progress-summary-bar">
        <div className="progress-summary-left">
          <div className="progress-summary-meta">
            <span className="progress-big-num">
              {progressSummary.doneChapters} / {progressSummary.totalChapters} 章
            </span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--accent)' }}>
              {progressSummary.pct}% 已掌握（{progressSummary.liveSiteCount} 个已上线站点）
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressSummary.pct}%` }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {confirmReset && (
            <button type="button" className="ctrl-btn" onClick={() => setConfirmReset(false)}>
              取消
            </button>
          )}
          <button
            type="button"
            className={`ctrl-btn ${confirmReset ? 'danger-confirm' : ''}`}
            onClick={handleResetClick}
          >
            <RotateCcw size={13} />
            <span>{confirmReset ? '确认清空全部进度？' : '重置本地进度'}</span>
          </button>
        </div>
      </div>

      <div className="progress-grid">
        {liveModules.map((mod) => {
          const doneSet = completedMap[mod.id] || new Set();
          const prog = progressSummary.byModule[mod.id] || { done: 0, total: mod.chapters.length, pct: 0 };

          return (
            <div key={mod.id} className={`progress-card tone-${mod.tone}`}>
              <div className="progress-card-head">
                <div className="progress-card-top">
                  <div>
                    <div className="module-card-code">{mod.code} · {mod.subtitle}</div>
                    <h3 className="progress-card-title">{mod.title}</h3>
                  </div>
                  <a
                    href={mod.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ctrl-btn"
                  >
                    <span>打开</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <div className="module-progress-row">
                  <div className="module-progress-meta">
                    <span>
                      {prog.done} / {prog.total} 章已完成
                    </span>
                    <span>{prog.pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill tone-fill" style={{ width: `${prog.pct}%` }} />
                  </div>
                </div>
              </div>

              <div className="progress-ch-list">
                {mod.chapters.map((ch) => {
                  const isDone = doneSet.has(ch.id);
                  return (
                    <div key={ch.id} className="progress-ch-item">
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
                          <span className="ch-row-desc">{ch.desc}</span>
                        </span>
                      </button>
                      <a
                        href={`${mod.url}${ch.anchor}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ch-jump-link"
                      >
                        直达 ↗
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="progress-storage-note">
        同域同步说明：总门户与子站同属 <code>https://mavericreate.top</code> 域名，直接兼容读写原子站的{' '}
        <code>{LLM_KEY}</code>（对象格式）与 <code>{HETEROSPEC_KEY}</code>（数组格式）。如果你同时开着多个标签页，在子站勾选掌握后切回这里会自动刷新进度。本地 <code>localhost</code> 预览时各端口独立存储。
      </div>
    </div>
  );
}
