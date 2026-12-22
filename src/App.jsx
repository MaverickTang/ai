import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookMarked, CheckCircle2, Compass, ExternalLink } from 'lucide-react';
import {
  HERO_CONTENT,
  LAYERS,
  MODULES,
  SITE_META,
} from './data/portalData.js';
import {
  clearAllProgress,
  computeProgressSummary,
  readCompletedMap,
  readPortalPrefs,
  writeModuleChapterToggle,
  writePortalPrefs,
} from './utils/progressStore.js';
import KnowledgeGraph from './components/KnowledgeGraph.jsx';
import LearningPathways from './components/LearningPathways.jsx';
import ModuleCatalog from './components/ModuleCatalog.jsx';
import ProgressTracker from './components/ProgressTracker.jsx';
import ArchitectureOverview from './components/ArchitectureOverview.jsx';
import PortalGuideModal from './components/PortalGuideModal.jsx';

const SECTIONS = [
  { id: 'knowledge-graph', num: '01', label: '知识星图' },
  { id: 'learning-paths', num: '02', label: '推荐路线' },
  { id: 'module-catalog', num: '03', label: '专题目录' },
  { id: 'progress-sync', num: '04', label: '进度汇总' },
  { id: 'site-architecture', num: '05', label: '架构与里程碑' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('knowledge-graph');
  const [selectedModuleId, setSelectedModuleId] = useState('llm-explainer');
  const [activePathId, setActivePathId] = useState('all');
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const [prefs, setPrefs] = useState(() => readPortalPrefs());
  const [completedMap, setCompletedMap] = useState(() => readCompletedMap());

  useEffect(() => {
    writePortalPrefs(prefs);
  }, [prefs]);

  // Listen to sibling tabs writing progress on the same mavericreate.top origin
  useEffect(() => {
    const onStorage = () => {
      setCompletedMap(readCompletedMap());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const progressSummary = useMemo(
    () => computeProgressSummary(completedMap),
    [completedMap]
  );

  const jumpToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const locateModuleInGraph = (moduleId, pathId) => {
    setSelectedModuleId(moduleId);
    if (pathId) setActivePathId(pathId);
    jumpToSection('knowledge-graph');
  };

  const handleToggleChapter = (moduleId, chapterId) => {
    setCompletedMap((prev) => writeModuleChapterToggle(moduleId, chapterId, prev));
  };

  const handleResetAll = () => {
    setCompletedMap(clearAllProgress());
  };

  const layerModuleCount = (layerId) =>
    MODULES.filter((m) => m.layer === layerId).length;

  const firstModuleInLayer = (layerId) =>
    MODULES.find((m) => m.layer === layerId)?.id || 'llm-explainer';

  return (
    <div className="app-shell">
      {/* Sticky Top Navbar */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href={SITE_META.homeUrl} className="brand-link" target="_blank" rel="noreferrer">
            <span className="brand-name">{SITE_META.brand}</span>
            <span className="brand-sep">/</span>
            <span className="brand-sub">{SITE_META.product}</span>
          </a>

          <div className="nav-right">
            <nav className="nav-ext-links" aria-label="外部链接">
              <a href={SITE_META.homeUrl} className="nav-ext-link" target="_blank" rel="noreferrer">
                Home ↗
              </a>
              <a href={SITE_META.blogUrl} className="nav-ext-link" target="_blank" rel="noreferrer">
                Blog ↗
              </a>
              <a href={SITE_META.githubUrl} className="nav-ext-link" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </nav>

            <button
              type="button"
              className="capsule-btn"
              onClick={() => setGlossaryOpen(true)}
            >
              <BookMarked size={13} />
              <span>学科速查</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Horizontal Nav */}
      <nav className="mobile-nav" aria-label="页面导航">
        <button
          type="button"
          className="mobile-pill"
          onClick={() => setGlossaryOpen(true)}
        >
          <BookMarked size={13} />
          <span>学科速查</span>
        </button>
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`mobile-pill ${activeSection === sec.id ? 'active' : ''}`}
            onClick={() => jumpToSection(sec.id)}
          >
            <span className="mono">{sec.num}</span>
            <span>{sec.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Two-Column Shell */}
      <div className="main-layout">
        <aside className="sidebar" aria-label="门户导航与进度">
          <div>
            <div className="sidebar-section-head">
              <span>总学习进度</span>
              <span>
                {progressSummary.doneChapters}/{progressSummary.totalChapters}
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressSummary.pct}%` }} />
            </div>
          </div>

          <div>
            <div className="sidebar-section-head">
              <span>门户目录</span>
            </div>
            <div className="sidebar-nav-list">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  className={`sidebar-nav-item ${activeSection === sec.id ? 'active' : ''}`}
                  onClick={() => jumpToSection(sec.id)}
                >
                  <span className="sidebar-nav-num">{sec.num}</span>
                  <span>{sec.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="sidebar-section-head">
              <span>按层定位星图</span>
            </div>
            <div className="sidebar-layer-list">
              {LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  className={`sidebar-layer-btn tone-${layer.tone}`}
                  onClick={() => locateModuleInGraph(firstModuleInLayer(layer.id), 'all')}
                >
                  <span className="sidebar-layer-label">
                    <span className="sidebar-layer-dot" />
                    <span className="mono" style={{ fontSize: 11 }}>{layer.id}</span>
                    <span>{layer.title}</span>
                  </span>
                  <span className="sidebar-layer-count">{layerModuleCount(layer.id)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-live-card">
            <div className="sidebar-section-head" style={{ marginBottom: 2 }}>
              <span>已上线站点直达</span>
            </div>
            <a
              href={SITE_META.llmUrl}
              target="_blank"
              rel="noreferrer"
              className="sidebar-live-link"
            >
              <span>llm-explainer（7 章）</span>
              <span className="live-arrow">↗</span>
            </a>
            <a
              href={SITE_META.heterospecUrl}
              target="_blank"
              rel="noreferrer"
              className="sidebar-live-link"
            >
              <span>HeteroSpec 论文（6 章）</span>
              <span className="live-arrow">↗</span>
            </a>
          </div>

          <div className="sidebar-tools">
            <button
              type="button"
              className="ctrl-btn"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setGlossaryOpen(true)}
            >
              <BookMarked size={14} /> 跨层学科速查
            </button>
          </div>
        </aside>

        <main className="content-col">
          {/* Hero */}
          <section className="hero">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1 className="hero-title">{HERO_CONTENT.title}</h1>
            <p className="hero-subtitle">{HERO_CONTENT.subtitle}</p>

            <div className="hero-actions">
              <a
                href={SITE_META.llmUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-cta primary"
              >
                <span>从 LLM 底座入门（7 章）</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={SITE_META.heterospecUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-cta"
              >
                <span>直达 HeteroSpec 论文站（6 章）</span>
                <ExternalLink size={14} />
              </a>
              <button
                type="button"
                className="hero-cta"
                onClick={() => jumpToSection('knowledge-graph')}
              >
                <Compass size={14} />
                <span>浏览 4 层知识星图</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="hero-kpi-grid">
              <div className="kpi-cell">
                <span className="kpi-label">LIVE SITES</span>
                <span className="kpi-value accent">
                  {progressSummary.liveSiteCount} / {progressSummary.totalPlannedCount}
                </span>
                <span className="kpi-sub">已点亮专题站</span>
              </div>
              <div className="kpi-cell">
                <span className="kpi-label">INTERACTIVE CHAPTERS</span>
                <span className="kpi-value">{progressSummary.totalChapters}</span>
                <span className="kpi-sub">已实装可交互章节</span>
              </div>
              <div className="kpi-cell">
                <span className="kpi-label">MY PROGRESS</span>
                <span className="kpi-value">
                  {progressSummary.doneChapters}/{progressSummary.totalChapters}
                </span>
                <span className="kpi-sub">同域自动同步进度</span>
              </div>
              <div className="kpi-cell">
                <span className="kpi-label">DISCIPLINE LAYERS</span>
                <span className="kpi-value">L0 → L3</span>
                <span className="kpi-sub">科普主干 + 论文独立站</span>
              </div>
            </div>

            <div className="editorial-callout">
              <strong>{HERO_CONTENT.calloutTitle}</strong>
              {HERO_CONTENT.calloutBody}
            </div>
          </section>

          {/* 01 / Interactive Knowledge Graph */}
          <section id="knowledge-graph" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">01 / INTERACTIVE KNOWLEDGE ATLAS</div>
                <h2 className="section-title">4 层 AI 学科交互知识星图</h2>
              </div>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-subtle)' }}>
                <CheckCircle2 size={12} style={{ verticalAlign: '-2px', marginRight: 5, color: 'var(--ok-color)' }} />
                实线框 = 已上线 · 虚线框 = 规划池
              </span>
            </div>
            <p className="section-lead">
              现代 AI 正在向“万物皆 Token + Transformer 骨干 + 预训练/后训练”收敛。<code>llm-explainer</code> 正位于学科最核心的 L1 脊柱位置，所有 L2 方向与 L3 论文站都可以精准挂在它的某一章后面。
            </p>

            <KnowledgeGraph
              selectedId={selectedModuleId}
              onSelect={setSelectedModuleId}
              activePathId={activePathId}
              onPathChange={(pid) => {
                setActivePathId(pid);
                if (pid === 'systems-paper') setSelectedModuleId('heterospec');
                else if (pid === 'beginner') setSelectedModuleId('llm-explainer');
                else if (pid === 'multimodal') setSelectedModuleId('vlm-explainer');
                else if (pid === 'rl-reasoning') setSelectedModuleId('rl-explainer');
              }}
              flowPlaying={prefs.flowPlaying}
              onToggleFlow={() =>
                setPrefs((prev) => ({ ...prev, flowPlaying: !prev.flowPlaying }))
              }
              flowSpeed={prefs.flowSpeed}
              onToggleSpeed={() =>
                setPrefs((prev) => ({ ...prev, flowSpeed: prev.flowSpeed === 1 ? 0.5 : 1 }))
              }
              completedMap={completedMap}
              progressSummary={progressSummary}
              onToggleChapter={handleToggleChapter}
            />
          </section>

          {/* 02 / Recommended Pathways */}
          <section id="learning-paths" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">02 / LEARNING PATHWAYS</div>
                <h2 className="section-title">按目标选路线，不用从头硬啃</h2>
              </div>
            </div>
            <p className="section-lead">
              点击任意路线卡片，上方知识星图会自动高亮这条依赖链路，并定位到推荐的起点专题。
            </p>

            <LearningPathways
              activePathId={activePathId}
              onActivatePath={(pathId, modId) => locateModuleInGraph(modId, pathId)}
            />
          </section>

          {/* 03 / Filterable Catalog */}
          <section id="module-catalog" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">03 / TOPIC CATALOG</div>
                <h2 className="section-title">全部专题与规划清单</h2>
              </div>
            </div>
            <p className="section-lead">
              按上线状态、层级或关键词检索全部 8 大方向与未来论文预留槽位，看看每个专题怎么和 <code>llm-explainer</code> 接上。
            </p>

            <ModuleCatalog
              progressSummary={progressSummary}
              onLocateInGraph={(modId) => locateModuleInGraph(modId, 'all')}
            />
          </section>

          {/* 04 / Progress Tracker */}
          <section id="progress-sync" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">04 / SYNCED PROGRESS</div>
                <h2 className="section-title">学习进度汇总（同域双向同步）</h2>
              </div>
            </div>
            <p className="section-lead">
              这里汇总了已上线的 2 个专题站共 13 个交互章节。直接打勾即可记录掌握状态，也能点“直达 ↗”跳回对应章节锚点。
            </p>

            <ProgressTracker
              completedMap={completedMap}
              progressSummary={progressSummary}
              onToggleChapter={handleToggleChapter}
              onResetAll={handleResetAll}
            />
          </section>

          {/* 05 / Architecture & Milestones */}
          <section id="site-architecture" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">05 / ARCHITECTURE & ROADMAP</div>
                <h2 className="section-title">双层混合站点架构与推进里程碑</h2>
              </div>
            </div>
            <p className="section-lead">
              通用科普汇总在 <code>/ai/</code> 形成清晰地图；个人科研论文独立建仓挂载到简洁子路径，方便直接附在论文 README 或分享给同行。
            </p>

            <ArchitectureOverview />
          </section>
        </main>
      </div>

      {/* Minimal Footer */}
      <footer className="site-footer">
        <div>{SITE_META.footerLeft}</div>
        <div className="footer-links">
          <a href={SITE_META.homeUrl} target="_blank" rel="noreferrer">Home</a>
          <a href={SITE_META.blogUrl} target="_blank" rel="noreferrer">Blog</a>
          <a href={SITE_META.llmUrl} target="_blank" rel="noreferrer">LLM Explainer</a>
          <a href={SITE_META.heterospecUrl} target="_blank" rel="noreferrer">HeteroSpec</a>
          <a href={SITE_META.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>

      <PortalGuideModal
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onJumpModule={(modId) => locateModuleInGraph(modId, 'all')}
      />
    </div>
  );
}
