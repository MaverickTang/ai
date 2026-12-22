import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { GLOSSARY_ITEMS, LAYERS, MODULE_MAP } from '../data/portalData.js';

export default function PortalGuideModal({ open, onClose, onJumpModule }) {
  const [query, setQuery] = useState('');
  const [layer, setLayer] = useState('all');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((it) => {
      if (layer !== 'all' && it.layer !== layer) return false;
      if (!q) return true;
      return `${it.term} ${it.def} ${it.layer}`.toLowerCase().includes(q);
    });
  }, [query, layer]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="跨层学科速查词典"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="section-code" style={{ marginBottom: 2 }}>
              QUICK GLOSSARY · L0 → L3
            </div>
            <h2 className="modal-title">AI 学科跨层速查词典（{GLOSSARY_ITEMS.length} 词）</h2>
          </div>
          <button type="button" className="ctrl-btn" onClick={onClose} aria-label="关闭弹窗">
            <X size={15} />
            <span>关闭</span>
          </button>
        </div>

        <div className="modal-search-bar">
          <label className="search-box" style={{ maxWidth: 280 }}>
            <Search size={14} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="搜索术语（如 RoPE / GRPO / Split-K）…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="filter-group">
            <button
              type="button"
              className={`capsule-btn ${layer === 'all' ? 'active' : ''}`}
              onClick={() => setLayer('all')}
            >
              全部
            </button>
            {LAYERS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`capsule-btn ${layer === l.id ? 'active' : ''}`}
                onClick={() => setLayer(l.id)}
              >
                {l.id}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-body">
          {items.length === 0 ? (
            <div className="empty-state">没有找到匹配的术语，换个关键词试试。</div>
          ) : (
            items.map((item) => {
              const targetMod = MODULE_MAP[item.moduleId];
              return (
                <div key={item.term} className={`glossary-card tone-${item.tone}`}>
                  <div className="glossary-card-top">
                    <span className="glossary-term">{item.term}</span>
                    <span className="status-badge toned">{item.layer}</span>
                  </div>
                  <p className="glossary-def">{item.def}</p>
                  {targetMod && (
                    <button
                      type="button"
                      className="glossary-jump"
                      onClick={() => {
                        onJumpModule(item.moduleId);
                        onClose();
                      }}
                    >
                      在星图定位：{targetMod.shortTitle} →
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
