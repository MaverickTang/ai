import { useId } from 'react';
import { ArrowRight, Check, ExternalLink, Pause, Play } from 'lucide-react';
import {
  GRAPH_EDGES,
  LAYERS,
  LEARNING_PATHS,
  MODULES,
  MODULE_MAP,
} from '../data/portalData.js';

const NODE_W = 188;
const NODE_H = 68;

const TONE_HEX = {
  q: '#7ab3f8',
  k: '#52d1a0',
  v: '#eab354',
  w: '#b497f8',
  kv: '#4fd1c5',
  hot: '#d4735e',
  ok: '#63d48c',
  subtle: '#6c6a66',
};

function getNodeBounds(mod) {
  return {
    left: mod.graphPos.x - NODE_W / 2,
    top: mod.graphPos.y - NODE_H / 2,
    right: mod.graphPos.x + NODE_W / 2,
    bottom: mod.graphPos.y + NODE_H / 2,
  };
}

function buildEdgePath(fromMod, toMod, edge) {
  const from = getNodeBounds(fromMod);
  const to = getNodeBounds(toMod);

  // Special direct bridge curving cleanly over L2 top nodes to link llm-explainer -> heterospec
  if (edge.directBridge) {
    const startX = from.right;
    const startY = fromMod.graphPos.y - 20;
    const endX = to.left;
    const endY = toMod.graphPos.y - 16;
    return `M ${startX} ${startY} C ${startX + 95} 82, ${endX - 180} 82, ${endX} ${endY}`;
  }

  // Vertical intra-layer dependency inside L2
  if (fromMod.layer === toMod.layer) {
    const goingDown = toMod.graphPos.y > fromMod.graphPos.y;
    const sx = goingDown ? from.right : from.right;
    const sy = goingDown ? from.bottom - 10 : from.top + 10;
    const ex = to.right;
    const ey = goingDown ? to.top + 10 : to.bottom - 10;
    const bulge = goingDown ? from.right + 42 : from.right + 30;
    return `M ${sx} ${sy} C ${bulge} ${sy}, ${bulge} ${ey}, ${ex} ${ey}`;
  }

  const startX = from.right;
  const startY = fromMod.graphPos.y;
  const endX = to.left;
  const endY = toMod.graphPos.y;
  const dx = Math.max(40, (endX - startX) * 0.5);
  return `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
}

export default function KnowledgeGraph({
  selectedId,
  onSelect,
  activePathId,
  onPathChange,
  flowPlaying,
  onToggleFlow,
  flowSpeed,
  onToggleSpeed,
  completedMap,
  progressSummary,
  onToggleChapter,
}) {
  const uid = useId().replace(/:/g, '');
  const markerDefault = `arrow-default-${uid}`;
  const markerAccent = `arrow-accent-${uid}`;
  const markerLive = `arrow-live-${uid}`;

  const activePath = LEARNING_PATHS.find((p) => p.id === activePathId) || LEARNING_PATHS[0];
  const pathNodeSet = new Set(activePath.nodes);
  const isAllPaths = activePathId === 'all';

  const selectedMod = MODULE_MAP[selectedId] || MODULE_MAP['llm-explainer'];
  const selectedDoneSet = completedMap[selectedMod.id] || new Set();
  const selectedProg = progressSummary.byModule[selectedMod.id];

  const isEdgeHighlighted = (edge) => {
    const connectedToSelected = edge.from === selectedMod.id || edge.to === selectedMod.id;
    if (!isAllPaths) {
      return edge.paths.includes(activePathId) || connectedToSelected;
    }
    return connectedToSelected;
  };

  const flowDuration = flowSpeed === 0.5 ? '2.6s' : '1.3s';

  const statusLabel = (mod) => {
    if (mod.status === 'live') return '已上线';
    if (mod.status === 'slot') return '论文预留';
    return '规划池';
  };

  return (
    <div className="graph-shell">
      {/* Toolbar */}
      <div className="graph-toolbar">
        <div className="graph-path-pills" role="tablist" aria-label="学习路线高亮">
          {LEARNING_PATHS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={activePathId === p.id}
              className={`capsule-btn toned tone-${p.tone} ${activePathId === p.id ? 'active' : ''}`}
              onClick={() => onPathChange(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="graph-flow-controls">
          <button type="button" className="ctrl-btn" onClick={onToggleFlow}>
            {flowPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{flowPlaying ? '暂停光流' : '播放光流'}</span>
          </button>
          <button type="button" className="ctrl-btn mono" onClick={onToggleSpeed}>
            {flowSpeed === 1 ? '1×' : '0.5×'}
          </button>
        </div>
      </div>

      <div className="graph-scroll-hint">← 左右滑动查看完整 4 层 AI 知识星图 →</div>

      {/* Interactive SVG Atlas */}
      <div className="graph-stage-wrap">
        <svg
          className="graph-svg"
          viewBox="0 0 1000 598"
          role="img"
          aria-label="AI 学科 4 层交互知识星图"
          style={{ '--flow-dur': flowDuration }}
        >
          <defs>
            <marker
              id={markerDefault}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" fill="rgba(255,255,255,0.28)" />
            </marker>
            <marker
              id={markerAccent}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#d4735e" />
            </marker>
            <marker
              id={markerLive}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#7ab3f8" />
            </marker>
          </defs>

          {/* Subtle Tier Group Header */}
          <rect x="16" y="12" width="730" height="24" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" />
          <text
            x="381"
            y="28"
            textAnchor="middle"
            fill="#a19f9a"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            letterSpacing="0.12em"
          >
            LAYER 1 · 通用 AI 科普体系（共享主站风格与术语）
          </text>

          <rect x="770" y="12" width="214" height="24" fill="rgba(212,115,94,0.07)" stroke="rgba(212,115,94,0.3)" />
          <text
            x="877"
            y="28"
            textAnchor="middle"
            fill="#d4735e"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            letterSpacing="0.08em"
          >
            LAYER 2 · 独立论文站
          </text>

          {/* 4 Layer Columns */}
          {LAYERS.map((layer) => (
            <g key={layer.id}>
              <rect
                x={layer.x}
                y="46"
                width={layer.width}
                height="536"
                fill={layer.tier === 'layer2' ? 'rgba(212,115,94,0.02)' : 'rgba(255,255,255,0.012)'}
                stroke={layer.tier === 'layer2' ? 'rgba(212,115,94,0.18)' : 'rgba(255,255,255,0.07)'}
              />
              <text
                x={layer.x + 12}
                y="67"
                fill={TONE_HEX[layer.tone]}
                fontSize="10.5"
                fontFamily="var(--font-mono)"
                letterSpacing="0.1em"
              >
                {layer.code}
              </text>
              <text x={layer.x + 12} y="85" fill="#f2efe9" fontSize="13.5" fontWeight="500">
                {layer.title}
              </text>
              <line
                x1={layer.x + 12}
                y1="95"
                x2={layer.x + layer.width - 12}
                y2="95"
                stroke="rgba(255,255,255,0.06)"
              />
            </g>
          ))}

          {/* Directed Edges */}
          {GRAPH_EDGES.map((edge) => {
            const fromMod = MODULE_MAP[edge.from];
            const toMod = MODULE_MAP[edge.to];
            if (!fromMod || !toMod) return null;

            const d = buildEdgePath(fromMod, toMod, edge);
            const active = isEdgeHighlighted(edge);
            const isDirect = Boolean(edge.directBridge);
            const dimmed = !isAllPaths && !active;

            let stroke = 'rgba(255,255,255,0.18)';
            let markerEnd = `url(#${markerDefault})`;
            let strokeWidth = 1.25;

            if (isDirect) {
              stroke = active ? '#d4735e' : 'rgba(212,115,94,0.45)';
              markerEnd = `url(#${markerAccent})`;
              strokeWidth = active ? 2 : 1.4;
            } else if (active) {
              stroke = edge.from === 'llm-explainer' && toMod.status === 'planned' ? '#7ab3f8' : '#d4735e';
              markerEnd =
                stroke === '#7ab3f8' ? `url(#${markerLive})` : `url(#${markerAccent})`;
              strokeWidth = 1.9;
            }

            return (
              <g key={edge.id} style={{ opacity: dimmed ? 0.16 : 1, transition: 'opacity 0.2s ease' }}>
                <path
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  markerEnd={markerEnd}
                />
                {active && (
                  <path
                    d={d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={strokeWidth + 0.3}
                    className={`atlas-flow-edge ${flowPlaying ? '' : 'paused'}`}
                    opacity="0.85"
                  />
                )}
              </g>
            );
          })}

          {/* Direct Bridge Label (rendered above edges so it stays crisp) */}
          <g style={{ pointerEvents: 'none' }}>
            <rect
              x="536"
              y="98"
              width="146"
              height="18"
              rx="9"
              fill="#0f0f11"
              stroke="rgba(212,115,94,0.45)"
            />
            <text
              x="609"
              y="110.5"
              textAnchor="middle"
              fill="#d4735e"
              fontSize="9.8"
              fontFamily="var(--font-mono)"
            >
              Ch5/Ch7 直连论文接力
            </text>
          </g>

          {/* Module Nodes */}
          {MODULES.map((mod) => {
            const { left, top } = getNodeBounds(mod);
            const isSelected = mod.id === selectedMod.id;
            const inPath = isAllPaths || pathNodeSet.has(mod.id);
            const isConnected =
              selectedMod.prereqs.includes(mod.id) || selectedMod.unlocks.includes(mod.id);
            const toneHex = TONE_HEX[mod.tone] || '#a19f9a';
            const modProg = progressSummary.byModule[mod.id];

            const strokeColor = isSelected
              ? '#d4735e'
              : mod.status === 'live'
                ? toneHex
                : isConnected
                  ? 'rgba(255,255,255,0.34)'
                  : 'rgba(255,255,255,0.16)';

            const fillColor = isSelected
              ? '#1a1615'
              : mod.status === 'live'
                ? '#141618'
                : '#111113';

            const nodeOpacity = !isAllPaths && !inPath && !isSelected ? 0.26 : 1;

            return (
              <g
                key={mod.id}
                className="graph-node"
                role="button"
                tabIndex={0}
                aria-label={`${mod.title}，${statusLabel(mod)}`}
                aria-pressed={isSelected}
                style={{ opacity: nodeOpacity, transition: 'opacity 0.2s ease' }}
                onClick={() => onSelect(mod.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(mod.id);
                  }
                }}
              >
                <rect
                  className="node-box"
                  x={left}
                  y={top}
                  width={NODE_W}
                  height={NODE_H}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 2 : mod.status === 'live' ? 1.5 : 1}
                  strokeDasharray={mod.status === 'live' ? undefined : '4 3'}
                />

                {/* Top accent bar for live nodes */}
                {mod.status === 'live' && (
                  <rect x={left} y={top} width={NODE_W} height="3" fill={toneHex} />
                )}

                {/* Status dot + code */}
                <circle
                  cx={left + 14}
                  cy={top + 18}
                  r="3.2"
                  fill={mod.status === 'live' ? '#63d48c' : mod.status === 'slot' ? '#6c6a66' : toneHex}
                  opacity={mod.status === 'live' ? 1 : 0.65}
                />
                <text
                  x={left + 23}
                  y={top + 21.5}
                  fill={mod.status === 'live' ? toneHex : '#a19f9a'}
                  fontSize="9.8"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.06em"
                >
                  {mod.code}
                </text>

                {/* Status / Progress badge on top right */}
                <text
                  x={left + NODE_W - 10}
                  y={top + 21.5}
                  textAnchor="end"
                  fill={mod.status === 'live' ? '#63d48c' : '#6c6a66'}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {mod.status === 'live' && modProg
                    ? `${modProg.done}/${modProg.total} 章`
                    : mod.status === 'slot'
                      ? 'SLOT'
                      : '规划'}
                </text>

                {/* Title */}
                <text
                  x={left + 12}
                  y={top + 43}
                  fill="#f2efe9"
                  fontSize="13.2"
                  fontWeight="500"
                >
                  {mod.shortTitle}
                </text>

                {/* Subpath */}
                <text
                  x={left + 12}
                  y={top + 59}
                  fill="#6c6a66"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {mod.subpath}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend Bar */}
      <div className="graph-legend-bar">
        <div className="graph-legend-items">
          <span className="legend-item">
            <span className="legend-swatch live" /> 已上线（可直达 & 同步进度）
          </span>
          <span className="legend-item">
            <span className="legend-swatch planned" /> 规划池 / 论文预留位
          </span>
          <span className="legend-item">
            <span className="legend-swatch direct" /> 现已打通直连路线
          </span>
        </div>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-subtle)' }}>
          点击任意节点切换下方详情档案
        </span>
      </div>

      {/* Linked Module Inspector */}
      <div className={`inspector-panel tone-${selectedMod.tone}`} aria-live="polite">
        <div className="inspector-left">
          <div className="inspector-badges">
            <span className={`status-badge ${selectedMod.status}`}>
              {selectedMod.status === 'live'
                ? '● 已上线'
                : selectedMod.status === 'slot'
                  ? '◌ 预留槽位'
                  : '○ 规划池'}
            </span>
            <span className="status-badge toned">{selectedMod.layerCode}</span>
            <span className="status-badge">{selectedMod.architectureTier}</span>
          </div>

          <div>
            <h3 className="inspector-title">{selectedMod.title}</h3>
            <div className="inspector-subpath">
              {selectedMod.url ? selectedMod.url : `规划路径：https://mavericreate.top${selectedMod.subpath}`}
            </div>
          </div>

          <p className="inspector-summary">{selectedMod.summary}</p>

          <div className="inspector-bridge">
            <strong>与体系的衔接点：</strong>
            {selectedMod.bridgePoint}
          </div>

          <div>
            <div className="inspector-ch-head" style={{ marginBottom: 8 }}>
              <span>核心知识点</span>
              <span>{selectedMod.topics.length} 项</span>
            </div>
            <div className="topic-chips">
              {selectedMod.topics.map((t) => (
                <span key={t} className="topic-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rel-row">
            {selectedMod.prereqs.length > 0 && (
              <div className="rel-group">
                <span className="mono" style={{ fontSize: 11 }}>前置依赖：</span>
                {selectedMod.prereqs.map((pid) => {
                  const pm = MODULE_MAP[pid];
                  return pm ? (
                    <button key={pid} type="button" className="rel-chip" onClick={() => onSelect(pid)}>
                      <span>{pm.layer}</span>
                      <span>{pm.shortTitle}</span>
                    </button>
                  ) : null;
                })}
              </div>
            )}
            {selectedMod.unlocks.length > 0 && (
              <div className="rel-group">
                <span className="mono" style={{ fontSize: 11 }}>下游解锁：</span>
                {selectedMod.unlocks.map((uidItem) => {
                  const um = MODULE_MAP[uidItem];
                  return um ? (
                    <button key={uidItem} type="button" className="rel-chip" onClick={() => onSelect(uidItem)}>
                      <span>{um.layer}</span>
                      <span>{um.shortTitle}</span>
                      <ArrowRight size={11} />
                    </button>
                  ) : null;
                })}
              </div>
            )}
          </div>

          <div className="inspector-actions">
            {selectedMod.status === 'live' ? (
              <>
                <a
                  href={selectedMod.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ctrl-btn primary"
                >
                  进入专题站点 <ExternalLink size={13} />
                </a>
                {selectedMod.repoUrl && (
                  <a
                    href={selectedMod.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ctrl-btn"
                  >
                    GitHub 仓库 <ExternalLink size={13} />
                  </a>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="ctrl-btn primary"
                  onClick={() => onSelect('llm-explainer')}
                >
                  先学已上线前置：LLM 底座 <ArrowRight size={13} />
                </button>
                <a
                  href={MODULE_MAP['llm-explainer'].url}
                  target="_blank"
                  rel="noreferrer"
                  className="ctrl-btn"
                >
                  打开 llm-explainer <ExternalLink size={13} />
                </a>
              </>
            )}
          </div>
        </div>

        {/* Right: Chapters / Planned Outline */}
        <div className="inspector-right">
          <div className="inspector-ch-head">
            <span>{selectedMod.status === 'live' ? '实装章节（勾选与子站同步）' : '规划大纲'}</span>
            <span>
              {selectedMod.status === 'live' && selectedProg
                ? `${selectedProg.done} / ${selectedProg.total} 已掌握`
                : `${selectedMod.chapters.length} 节`}
            </span>
          </div>

          {selectedMod.status === 'live' && selectedProg && (
            <div className="progress-track">
              <div className="progress-fill tone-fill" style={{ width: `${selectedProg.pct}%` }} />
            </div>
          )}

          <div className="inspector-ch-list">
            {selectedMod.chapters.map((ch) => {
              const isLive = selectedMod.status === 'live';
              const isDone = isLive && selectedDoneSet.has(ch.id);

              return (
                <div key={ch.id} className="inspector-ch-row">
                  {isLive ? (
                    <button
                      type="button"
                      className="ch-check-btn"
                      onClick={() => onToggleChapter(selectedMod.id, ch.id)}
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
                      href={`${selectedMod.url}${ch.anchor}`}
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
      </div>
    </div>
  );
}
