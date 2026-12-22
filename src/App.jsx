import { useEffect, useMemo, useState } from 'react';
import { SITE_META } from './data/portalData.js';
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

export default function App() {
  // null means drawer is closed by default so the landing view stays pristine
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [activePathId, setActivePathId] = useState('all');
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

  const progressSummary = useMemo(
    () => computeProgressSummary(completedMap),
    [completedMap]
  );

  const openModuleFromBelow = (moduleId) => {
    setActivePathId('all');
    setSelectedModuleId(moduleId);
    const el = document.getElementById('knowledge-graph');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

      {/* Zero-Hero Layout: Star Map → Milestones → Deep Convergence Guide */}
      <main className="page-shell">
        {/* 01 / Interactive Knowledge Star Map (fits cleanly inside desktop first fold) */}
        <section id="knowledge-graph" className="atlas-section first-fold" aria-label="AI 学科 4 层交互知识星图">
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
