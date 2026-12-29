import { useId } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  GRAPH_EDGES,
  LAYERS,
  LEARNING_PATHS,
  MODULES,
  MODULE_MAP,
} from '../data/portalData.js';

const NODE_W = 188;
const NODE_H = 62;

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

  if (edge.directBridge) {
    const startX = from.right;
    const startY = fromMod.graphPos.y - 18;
    const endX = to.left;
    const endY = toMod.graphPos.y - 15;
    return `M ${startX} ${startY} C ${startX + 90} 72, ${endX - 185} 72, ${endX} ${endY}`;
  }

  if (fromMod.layer === toMod.layer) {
    const goingDown = toMod.graphPos.y > fromMod.graphPos.y;
    const sx = from.right;
    const sy = goingDown ? from.bottom - 9 : from.top + 9;
    const ex = to.right;
    const ey = goingDown ? to.top + 9 : to.bottom - 9;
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
  progressSummary,
}) {
  const uid = useId().replace(/:/g, '');
  const markerDefault = `arrow-default-${uid}`;
  const markerAccent = `arrow-accent-${uid}`;
  const markerLive = `arrow-live-${uid}`;

  const activePath = LEARNING_PATHS.find((p) => p.id === activePathId) || LEARNING_PATHS[0];
  const pathNodeSet = new Set(activePath.nodes);
  const isAllPaths = activePathId === 'all';

  const selectedMod = selectedId ? MODULE_MAP[selectedId] : null;

  const isEdgeHighlighted = (edge) => {
    const connectedToSelected =
      selectedMod && (edge.from === selectedMod.id || edge.to === selectedMod.id);
    if (!isAllPaths) {
      return edge.paths.includes(activePathId) || Boolean(connectedToSelected);
    }
    return Boolean(connectedToSelected);
  };

  const flowDuration = flowSpeed === 0.5 ? '2.6s' : '1.3s';

  const statusLabel = (mod) => {
    if (mod.status === 'live') return '已上线';
    if (mod.status === 'signpost') return '延伸路标';
    return '论文预留';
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

      <div className="graph-scroll-hint">← 左右滑动查看完整 4 层现代 AI 知识星图 →</div>

      {/* Compact Full-Width SVG Atlas */}
      <div className="graph-stage-wrap">
        <svg
          className="graph-svg"
          viewBox="0 0 1000 544"
          role="img"
          aria-label="现代 AI 4 层交互知识星图"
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

          {/* Tier Group Headers */}
          <rect x="16" y="8" width="730" height="22" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" />
          <text
            x="381"
            y="23"
            textAnchor="middle"
            fill="#a19f9a"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.12em"
          >
            LAYER 1 · 现代 AI 核心科普体系
          </text>

          <rect x="770" y="8" width="214" height="22" fill="rgba(212,115,94,0.07)" stroke="rgba(212,115,94,0.3)" />
          <text
            x="877"
            y="23"
            textAnchor="middle"
            fill="#d4735e"
            fontSize="10"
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
                y="40"
                width={layer.width}
                height="490"
                fill={layer.tier === 'layer2' ? 'rgba(212,115,94,0.02)' : 'rgba(255,255,255,0.012)'}
                stroke={layer.tier === 'layer2' ? 'rgba(212,115,94,0.18)' : 'rgba(255,255,255,0.07)'}
              />
              <text
                x={layer.x + 12}
                y="59"
                fill={TONE_HEX[layer.tone]}
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="0.1em"
              >
                {layer.code}
              </text>
              <text x={layer.x + 12} y="76" fill="#f2efe9" fontSize="13" fontWeight="500">
                {layer.title}
              </text>
              <line
                x1={layer.x + 12}
                y1="84"
                x2={layer.x + layer.width - 12}
                y2="84"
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
              stroke =
                edge.from === 'llm-explainer' && toMod.status === 'signpost' ? '#7ab3f8' : '#d4735e';
              markerEnd = stroke === '#7ab3f8' ? `url(#${markerLive})` : `url(#${markerAccent})`;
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

          {/* Direct Bridge Pill (rendered cleanly above dashed curve) */}
          <g style={{ pointerEvents: 'none' }}>
            <rect
              x="536"
              y="88"
              width="146"
              height="18"
              rx="9"
              fill="#0f0f11"
              stroke="rgba(212,115,94,0.45)"
            />
            <text
              x="609"
              y="100.5"
              textAnchor="middle"
              fill="#d4735e"
              fontSize="9.6"
              fontFamily="var(--font-mono)"
            >
              Ch5/Ch7 直连论文接力
            </text>
          </g>

          {/* Module Nodes */}
          {MODULES.map((mod) => {
            const { left, top } = getNodeBounds(mod);
            const isSelected = Boolean(selectedMod && mod.id === selectedMod.id);
            const inPath = isAllPaths || pathNodeSet.has(mod.id);
            const isConnected =
              selectedMod &&
              (selectedMod.prereqs.includes(mod.id) || selectedMod.unlocks.includes(mod.id));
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
                aria-label={`${mod.title}，${statusLabel(mod)}，点击打开详情抽屉`}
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

                {mod.status === 'live' && (
                  <rect x={left} y={top} width={NODE_W} height="3" fill={toneHex} />
                )}

                <circle
                  cx={left + 13}
                  cy={top + 16}
                  r="3"
                  fill={
                    mod.status === 'live'
                      ? '#63d48c'
                      : mod.status === 'slot'
                        ? '#6c6a66'
                        : toneHex
                  }
                  opacity={mod.status === 'live' ? 1 : 0.65}
                />
                <text
                  x={left + 22}
                  y={top + 19.5}
                  fill={mod.status === 'live' ? toneHex : '#a19f9a'}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.05em"
                >
                  {mod.code}
                </text>

                <text
                  x={left + NODE_W - 10}
                  y={top + 19.5}
                  textAnchor="end"
                  fill={mod.status === 'live' ? '#63d48c' : '#6c6a66'}
                  fontSize="9.2"
                  fontFamily="var(--font-mono)"
                >
                  {mod.status === 'live' && modProg
                    ? `${modProg.done}/${modProg.total} 章`
                    : mod.status === 'signpost'
                      ? '路标'
                      : 'SLOT'}
                </text>

                <text
                  x={left + 12}
                  y={top + 39}
                  fill="#f2efe9"
                  fontSize="12.8"
                  fontWeight="500"
                >
                  {mod.shortTitle}
                </text>

                <text
                  x={left + 12}
                  y={top + 54}
                  fill="#6c6a66"
                  fontSize="9.6"
                  fontFamily="var(--font-mono)"
                >
                  {mod.subpath}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Legend Bar */}
      <div className="graph-legend-bar">
        <div className="graph-legend-items">
          <span className="legend-item">
            <span className="legend-swatch live" /> 已上线（6 站 49 章 · 同步进度）
          </span>
          <span className="legend-item">
            <span className="legend-swatch planned" /> 延伸路标 / 论文预留（不单开站）
          </span>
          <span className="legend-item">
            <span className="legend-swatch direct" /> 现已打通直连路线
          </span>
        </div>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-subtle)' }}>
          点击任意节点展开右侧详情抽屉
        </span>
      </div>
    </div>
  );
}
