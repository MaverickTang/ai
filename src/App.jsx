import { useEffect, useMemo, useState } from 'react';
import { AI_ERAS, SITE_META } from './data/portalData.js';
import {
  computeProgressSummary,
  readCompletedMap,
  readPortalPrefs,
  writeModuleChapterToggle,
  writePortalPrefs,
} from './utils/progressStore.js';
import KnowledgeGraph from './components/KnowledgeGraph.jsx';
import ModuleDrawer from './components/ModuleDrawer.jsx';
import Milestones from './components/Milestones.jsx';
import ConvergenceParadigm from './components/ConvergenceParadigm.jsx';

const NAV_SECTIONS = [
  { id: 'knowledge-graph', num: '01', label: '知识星图', mobileLabel: '星图' },
  { id: 'milestones', num: '02', label: '推进里程碑', mobileLabel: '里程碑' },
  { id: 'convergence', num: '03', label: '大收敛范式', mobileLabel: '大收敛' },
];

const CONVERGENCE_SUBS = [
  { id: 'pillar-token', label: '万物皆 Token' },
  { id: 'pillar-backbone', label: 'Transformer 骨干' },
  { id: 'pillar-training', label: '预训练 + 后训练' },
];

export default function App() {
  // null means drawer is closed by default so the landing view stays clean
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [activePathId, setActivePathId] = useState('all');
  const [activeSection, setActiveSection] = useState('knowledge-graph');
  const [activeSubId, setActiveSubId] = useState(null);
  const [prefs, setPrefs] = useState(() => readPortalPrefs());
  const [completedMap, setCompletedMap] = useState(() => readCompletedMap());

  useEffect(() => {
    writePortalPrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    const onStorage = () => {
      setCompletedMap(readCompletedMap());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const subIds = CONVERGENCE_SUBS.map((s) => s.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (subIds.includes(id)) {
            setActiveSubId(id);
            setActiveSection('convergence');
          } else if (sectionIds.includes(id)) {
            setActiveSection(id);
            if (id !== 'convergence') setActiveSubId(null);
          }
        });
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: 0.05 }
    );

    [...sectionIds, ...subIds].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const progressSummary = useMemo(
    () => computeProgressSummary(completedMap),
    [completedMap]
  );

  const jumpToId = (id, parentSection) => {
    if (parentSection) {
      setActiveSection(parentSection);
      setActiveSubId(id);
    } else {
      setActiveSection(id);
      if (id !== 'convergence') setActiveSubId(null);
    }
    if (id === 'knowledge-graph') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openModuleFromBelow = (moduleId) => {
    setActivePathId('all');
    setSelectedModuleId(moduleId);
    jumpToId('knowledge-graph');
  };

  const handleToggleChapter = (moduleId, chapterId) => {
    setCompletedMap((prev) => writeModuleChapterToggle(moduleId, chapterId, prev));
  };

  return (
    <div className="app-shell">
      {/* Minimal Sticky Top Navbar */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href={SITE_META.homeUrl} className="brand-link" target="_blank" rel="noreferrer">
            <span className="brand-name">{SITE_META.brand}</span>
            <span className="brand-sep">/</span>
            <span className="brand-sub">{SITE_META.product}</span>
          </a>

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
        </div>
      </header>

      {/* Mobile Sticky 3-Pill Nav (shown when sidebar collapses) */}
      <nav className="mobile-nav" aria-label="页面快速定位">
        {NAV_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`mobile-pill ${activeSection === sec.id ? 'active' : ''}`}
            onClick={() => jumpToId(sec.id)}
          >
            <span className="mono">{sec.num}</span>
            <span>{sec.mobileLabel}</span>
          </button>
        ))}
      </nav>

      {/* Two-Column Shell: Minimal Sidebar + Compact Header + 3 Sections */}
      <div className="atlas-layout">
        <aside className="sidebar" aria-label="页面快速定位">
          <div className="sidebar-title">快速定位</div>
          <nav className="sidebar-nav">
            {NAV_SECTIONS.map((sec) => {
              const isParentActive = activeSection === sec.id;
              return (
                <div key={sec.id} className="sidebar-group">
                  <button
                    type="button"
                    className={`sidebar-item ${isParentActive ? 'active' : ''}`}
                    onClick={() => jumpToId(sec.id)}
                  >
                    <span className="sidebar-num">{sec.num}</span>
                    <span>{sec.label}</span>
                  </button>

                  {sec.id === 'convergence' && (
                    <div className="sidebar-sublist">
                      {CONVERGENCE_SUBS.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          className={`sidebar-subitem ${activeSubId === sub.id ? 'active' : ''}`}
                          onClick={() => jumpToId(sub.id, 'convergence')}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        <main className="content-col">
          {/* Compact Header + Era Strip */}
          <div className="hero-compact">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>MAVERICREATE · MODERN AI INTERACTIVE ATLAS</span>
            </div>
            <h1 className="hero-compact-title">现代 AI（深度学习与大模型）交互知识星图</h1>
            <p className="hero-compact-scope">
              聚焦深度学习、Transformer 大模型、AI Infra 与 Agent 主线（6 站 49 章现已完工）；早期符号主义与经典统计学习暂未展开。
            </p>
            <div className="era-strip" aria-label="AI 范式演进坐标">
              <span className="era-strip-tag mono">SCOPE</span>
              <div className="era-strip-items">
                {AI_ERAS.map((era, idx) => (
                  <span key={era.id} className="era-strip-group">
                    <span className={`era-item ${era.covered ? 'covered' : 'outside'}`} title={era.note}>
                      <span className="era-year mono">{era.year}</span>
                      <span className="era-label">{era.label}</span>
                      {era.covered && <span className="era-dot" aria-hidden="true" />}
                    </span>
                    {idx < AI_ERAS.length - 1 && (
                      <span className="era-arrow" aria-hidden="true">→</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 01 / Interactive Knowledge Star Map */}
          <section id="knowledge-graph" className="atlas-section" aria-label="现代 AI 4 层交互知识星图">
            <KnowledgeGraph
              selectedId={selectedModuleId}
              onSelect={setSelectedModuleId}
              activePathId={activePathId}
              onPathChange={(pid) => setActivePathId(pid)}
              flowPlaying={prefs.flowPlaying}
              onToggleFlow={() =>
                setPrefs((prev) => ({ ...prev, flowPlaying: !prev.flowPlaying }))
              }
              flowSpeed={prefs.flowSpeed}
              onToggleSpeed={() =>
                setPrefs((prev) => ({ ...prev, flowSpeed: prev.flowSpeed === 1 ? 0.5 : 1 }))
              }
              progressSummary={progressSummary}
            />
          </section>

          {/* 02 / Milestones */}
          <section id="milestones" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">02 / MILESTONES</div>
                <h2 className="section-title">推进里程碑</h2>
              </div>
            </div>
            <Milestones />
          </section>

          {/* 03 / Deep Convergence Guide */}
          <section id="convergence" className="atlas-section">
            <div className="section-head">
              <div>
                <div className="section-code">03 / THE BIG CONVERGENCE</div>
                <h2 className="section-title">现代 AI 正在向“万物皆 Token + Transformer 骨干 + 预训练 / 后训练”收敛</h2>
              </div>
            </div>
            <p className="section-lead">
              把这三个底层模块真正拆开看懂，再去读多模态、长上下文、推理加速或具身智能，你会发现它们全都在同一套骨架上换零件。
            </p>
            <ConvergenceParadigm onLocateModule={openModuleFromBelow} />
          </section>
        </main>
      </div>

      {/* Minimal Footer */}
      <footer className="site-footer">
        <div>{SITE_META.footerLeft}</div>
        <div className="footer-links">
          <a href={SITE_META.homeUrl} target="_blank" rel="noreferrer">Home</a>
          <a href={SITE_META.blogUrl} target="_blank" rel="noreferrer">Blog</a>
          <a href={SITE_META.dlUrl} target="_blank" rel="noreferrer">DL Foundations</a>
          <a href={SITE_META.llmUrl} target="_blank" rel="noreferrer">LLM Explainer</a>
          <a href={SITE_META.vlmUrl} target="_blank" rel="noreferrer">VLM Explainer</a>
          <a href={SITE_META.aiInfraUrl} target="_blank" rel="noreferrer">AI Infra</a>
          <a href={SITE_META.aiAgentUrl} target="_blank" rel="noreferrer">AI Agent</a>
          <a href={SITE_META.heterospecUrl} target="_blank" rel="noreferrer">HeteroSpec</a>
          <a href={SITE_META.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>

      {/* Right-Side Module Detail Drawer (opens on node click) */}
      <ModuleDrawer
        moduleId={selectedModuleId}
        onClose={() => setSelectedModuleId(null)}
        onSelectModule={setSelectedModuleId}
        completedMap={completedMap}
        progressSummary={progressSummary}
        onToggleChapter={handleToggleChapter}
      />
    </div>
  );
}
