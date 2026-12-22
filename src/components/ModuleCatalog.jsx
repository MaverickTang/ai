import { useMemo, useState } from 'react';
import { Crosshair, ExternalLink, Search } from 'lucide-react';
import { LAYERS, MODULES } from '../data/portalData.js';

export default function ModuleCatalog({ progressSummary, onLocateInGraph }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [layerFilter, setLayerFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODULES.filter((mod) => {
      if (statusFilter === 'live' && mod.status !== 'live') return false;
      if (statusFilter === 'planned' && mod.status === 'live') return false;
      if (layerFilter !== 'all' && mod.layer !== layerFilter) return false;
      if (!q) return true;
      const hay = [
        mod.title,
        mod.shortTitle,
        mod.subtitle,
        mod.summary,
        mod.bridgePoint,
        mod.topics.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [statusFilter, layerFilter, query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="catalog-controls">
        <div className="catalog-filter-row">
          <div className="filter-group" aria-label="按上线状态筛选">
            {[
              { id: 'all', label: `全部 (${MODULES.length})` },
              { id: 'live', label: `已上线 (${MODULES.filter((m) => m.status === 'live').length})` },
              { id: 'planned', label: `规划与预留 (${MODULES.filter((m) => m.status !== 'live').length})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`capsule-btn ${statusFilter === item.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="search-box">
            <Search size={14} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="搜索专题、知识点或衔接说明…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        <div className="filter-group" aria-label="按层级筛选">
          <button
            type="button"
            className={`ctrl-btn ${layerFilter === 'all' ? 'active' : ''}`}
            onClick={() => setLayerFilter('all')}
          >
            全部层级
          </button>
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              className={`ctrl-btn ${layerFilter === layer.id ? 'active' : ''}`}
              onClick={() => setLayerFilter(layer.id)}
            >
              <span className="mono">{layer.id}</span>
              <span>{layer.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="catalog-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            没有匹配当前筛选条件的专题，可以试试清空搜索词或切换回“全部层级”。
          </div>
        ) : (
          filtered.map((mod) => {
            const prog = progressSummary.byModule[mod.id];
            return (
              <article
                key={mod.id}
                className={`module-card tone-${mod.tone} ${mod.status === 'slot' ? 'slot' : ''}`}
              >
                <div className="module-card-head">
                  <div>
                    <div className="module-card-code">{mod.layerCode}</div>
                    <h3 className="module-card-title">{mod.title}</h3>
                  </div>
                  <span className={`status-badge ${mod.status}`}>
                    {mod.status === 'live'
                      ? '● 已上线'
                      : mod.status === 'slot'
                        ? '预留'
                        : '规划池'}
                  </span>
                </div>

                <p className="module-card-summary">{mod.summary}</p>

                <div className="topic-chips">
                  {mod.topics.slice(0, 4).map((t) => (
                    <span key={t} className="topic-chip">
                      {t}
                    </span>
                  ))}
                  {mod.topics.length > 4 && (
                    <span className="topic-chip mono" style={{ color: 'var(--ink-subtle)' }}>
                      +{mod.topics.length - 4}
                    </span>
                  )}
                </div>

                {mod.status === 'live' && prog && (
                  <div className="module-progress-row">
                    <div className="module-progress-meta">
                      <span>学习进度</span>
                      <span>
                        {prog.done}/{prog.total} 章 · {prog.pct}%
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill tone-fill" style={{ width: `${prog.pct}%` }} />
                    </div>
                  </div>
                )}

                <div className="module-card-bridge">
                  <strong>衔接：</strong>
                  {mod.bridgePoint}
                </div>

                <div className="module-card-foot">
                  <button
                    type="button"
                    className="ctrl-btn"
                    onClick={() => onLocateInGraph(mod.id)}
                  >
                    <Crosshair size={13} />
                    <span>星图定位</span>
                  </button>

                  {mod.status === 'live' ? (
                    <a
                      href={mod.url}
                      target="_blank"
                      rel="noreferrer"
                      className="ctrl-btn primary"
                    >
                      <span>进入站点</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-subtle)' }}>
                      {mod.subpath}
                    </span>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
