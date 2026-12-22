import { useEffect, useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { HERO_CONTENT, SITE_META } from './data/portalData.js';
import {
  computeProgressSummary,
  readCompletedMap,
  readPortalPrefs,
  writeModuleChapterToggle,
  writePortalPrefs,
} from './utils/progressStore.js';
import ConvergenceParadigm from './components/ConvergenceParadigm.jsx';
import KnowledgeGraph from './components/KnowledgeGraph.jsx';
import Milestones from './components/Milestones.jsx';

export default function App() {
  const [selectedModuleId, setSelectedModuleId] = useState('llm-explainer');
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

  const locateModuleInGraph = (moduleId) => {
    setSelectedModuleId(moduleId);
    setActivePathId('all');
    const el = document.getElementById('knowledge-graph');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleChapter = (moduleId, chapterId) => {
    setCompletedMap((prev) => writeModuleChapterToggle(moduleId, chapterId, prev));
  };

  const llmProg = progressSummary.byModule['llm-explainer'];
  const hsProg = progressSummary.byModule.heterospec;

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

      {/* Clean Single-Column Editorial Shell */}
      <main className="page-shell">
        {/* Minimal Hero */}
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
              <span>LLM 底座（{llmProg ? `${llmProg.done}/${llmProg.total}` : '7'} 章）</span>
              <ExternalLink size={13} />
            </a>
            <a
              href={SITE_META.heterospecUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-cta"
            >
              <span>HeteroSpec 论文（{hsProg ? `${hsProg.done}/${hsProg.total}` : '6'} 章）</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </section>

        {/* 01 / Convergence Paradigm */}
        <section id="convergence" className="atlas-section">
          <div className="section-head">
            <div>
              <div className="section-code">01 / THE BIG CONVERGENCE</div>
              <h2 className="section-title">为什么整个 AI 学科越来越像一套公式？</h2>
            </div>
          </div>
          <p className="section-lead">
            现代 AI 正在向“万物皆 Token + Transformer 骨干 + 预训练 / 后训练”收敛。看透这三步，再去读多模态、推理优化或具身智能，就会发现它们都在同一套骨架上换零件。
          </p>
          <ConvergenceParadigm onLocateModule={locateModuleInGraph} />
        </section>

        {/* 02 / Interactive Knowledge Atlas */}
        <section id="knowledge-graph" className="atlas-section">
          <div className="section-head">
            <div>
              <div className="section-code">02 / KNOWLEDGE ATLAS</div>
              <h2 className="section-title">4 层 AI 学科交互知识星图</h2>
            </div>
            <span className="section-hint">实线框已上线 · 虚线框规划池</span>
          </div>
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

        {/* 03 / Milestones */}
        <section id="milestones" className="atlas-section">
          <div className="section-head">
            <div>
              <div className="section-code">03 / MILESTONES</div>
              <h2 className="section-title">推进里程碑</h2>
            </div>
          </div>
          <Milestones />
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
    </div>
  );
}
