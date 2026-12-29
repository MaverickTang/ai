/**
 * Same-origin localStorage progress sync utilities for mavericreate.top.
 *
 * Strictly preserves sibling apps' exact storage schemas:
 * - dl-foundations:        localStorage['dl-foundations-completed-v1'] => { ch1: true, ... }
 * - llm-explainer:         localStorage['llm-explainer-completed-v1']  => { ch1: true, ... }
 * - vlm-explainer:         localStorage['vlm-explainer-completed-v1']  => { ch1: true, ... }
 * - ai-infra:              localStorage['ai-infra-completed-v1']       => { ch1: true, ... }
 * - ai-agent:              localStorage['ai-agent-completed-v1']       => { ch1: true, ... }
 * - heterospec--explainer: localStorage['heterospec-completed-v1']     => ['ch1', ...]
 */

import { MODULES } from '../data/portalData.js';

export const DL_KEY = 'dl-foundations-completed-v1';
export const LLM_KEY = 'llm-explainer-completed-v1';
export const VLM_KEY = 'vlm-explainer-completed-v1';
export const AI_INFRA_KEY = 'ai-infra-completed-v1';
export const AI_AGENT_KEY = 'ai-agent-completed-v1';
export const HETEROSPEC_KEY = 'heterospec-completed-v1';
export const PORTAL_PREFS_KEY = 'ai-portal-prefs-v1';

const DEFAULT_PREFS = {
  flowPlaying: true,
  flowSpeed: 1,
};

function safeReadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function readCompletedMap() {
  const dlRaw = safeReadJson(DL_KEY, {});
  const llmRaw = safeReadJson(LLM_KEY, {});
  const vlmRaw = safeReadJson(VLM_KEY, {});
  const infraRaw = safeReadJson(AI_INFRA_KEY, {});
  const agentRaw = safeReadJson(AI_AGENT_KEY, {});
  const hsRaw = safeReadJson(HETEROSPEC_KEY, []);

  const dlSet = new Set();
  if (dlRaw && typeof dlRaw === 'object' && !Array.isArray(dlRaw)) {
    Object.entries(dlRaw).forEach(([chId, val]) => {
      if (val) dlSet.add(chId);
    });
  }

  const llmSet = new Set();
  if (llmRaw && typeof llmRaw === 'object' && !Array.isArray(llmRaw)) {
    Object.entries(llmRaw).forEach(([chId, val]) => {
      if (val) llmSet.add(chId);
    });
  }

  const vlmSet = new Set();
  if (vlmRaw && typeof vlmRaw === 'object' && !Array.isArray(vlmRaw)) {
    Object.entries(vlmRaw).forEach(([chId, val]) => {
      if (val) vlmSet.add(chId);
    });
  }

  const infraSet = new Set();
  if (infraRaw && typeof infraRaw === 'object' && !Array.isArray(infraRaw)) {
    Object.entries(infraRaw).forEach(([chId, val]) => {
      if (val) infraSet.add(chId);
    });
  }

  const agentSet = new Set();
  if (agentRaw && typeof agentRaw === 'object' && !Array.isArray(agentRaw)) {
    Object.entries(agentRaw).forEach(([chId, val]) => {
      if (val) agentSet.add(chId);
    });
  }

  const hsSet = new Set();
  if (Array.isArray(hsRaw)) {
    hsRaw.forEach((chId) => {
      if (typeof chId === 'string' && chId) hsSet.add(chId);
    });
  }

  return {
    'dl-foundations': dlSet,
    'llm-explainer': llmSet,
    'vlm-explainer': vlmSet,
    'ai-infra': infraSet,
    'ai-agent': agentSet,
    heterospec: hsSet,
  };
}

export function writeModuleChapterToggle(moduleId, chapterId, currentMap) {
  const next = {
    'dl-foundations': new Set(currentMap['dl-foundations']),
    'llm-explainer': new Set(currentMap['llm-explainer']),
    'vlm-explainer': new Set(currentMap['vlm-explainer']),
    'ai-infra': new Set(currentMap['ai-infra']),
    'ai-agent': new Set(currentMap['ai-agent']),
    heterospec: new Set(currentMap.heterospec),
  };

  const target = next[moduleId];
  if (!target) return next;

  if (target.has(chapterId)) {
    target.delete(chapterId);
  } else {
    target.add(chapterId);
  }

  if (moduleId === 'dl-foundations') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(DL_KEY, obj);
  } else if (moduleId === 'llm-explainer') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(LLM_KEY, obj);
  } else if (moduleId === 'vlm-explainer') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(VLM_KEY, obj);
  } else if (moduleId === 'ai-infra') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(AI_INFRA_KEY, obj);
  } else if (moduleId === 'ai-agent') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(AI_AGENT_KEY, obj);
  } else if (moduleId === 'heterospec') {
    safeWriteJson(HETEROSPEC_KEY, Array.from(target));
  }

  return next;
}

export function clearAllProgress() {
  safeWriteJson(DL_KEY, {});
  safeWriteJson(LLM_KEY, {});
  safeWriteJson(VLM_KEY, {});
  safeWriteJson(AI_INFRA_KEY, {});
  safeWriteJson(AI_AGENT_KEY, {});
  safeWriteJson(HETEROSPEC_KEY, []);
  return {
    'dl-foundations': new Set(),
    'llm-explainer': new Set(),
    'vlm-explainer': new Set(),
    'ai-infra': new Set(),
    'ai-agent': new Set(),
    heterospec: new Set(),
  };
}

export function computeProgressSummary(completedMap) {
  const liveModules = MODULES.filter((m) => m.status === 'live');
  let totalChapters = 0;
  let doneChapters = 0;
  const byModule = {};

  liveModules.forEach((mod) => {
    const modDoneSet = completedMap[mod.id] || new Set();
    const validIds = new Set(mod.chapters.map((c) => c.id));
    let count = 0;
    modDoneSet.forEach((id) => {
      if (validIds.has(id)) count += 1;
    });
    totalChapters += mod.chapters.length;
    doneChapters += count;
    byModule[mod.id] = {
      done: count,
      total: mod.chapters.length,
      pct: mod.chapters.length > 0 ? Math.round((count / mod.chapters.length) * 100) : 0,
    };
  });

  return {
    liveSiteCount: liveModules.length,
    totalPlannedCount: MODULES.filter((m) => m.status !== 'slot').length,
    doneChapters,
    totalChapters,
    pct: totalChapters > 0 ? Math.round((doneChapters / totalChapters) * 100) : 0,
    byModule,
  };
}

export function readPortalPrefs() {
  const raw = safeReadJson(PORTAL_PREFS_KEY, {});
  return {
    flowPlaying: typeof raw.flowPlaying === 'boolean' ? raw.flowPlaying : DEFAULT_PREFS.flowPlaying,
    flowSpeed: raw.flowSpeed === 0.5 || raw.flowSpeed === 1 ? raw.flowSpeed : DEFAULT_PREFS.flowSpeed,
  };
}

export function writePortalPrefs(prefs) {
  safeWriteJson(PORTAL_PREFS_KEY, prefs);
}
