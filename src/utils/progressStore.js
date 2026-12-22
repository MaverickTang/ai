/**
 * Same-origin localStorage progress sync utilities for mavericreate.top.
 *
 * Strictly preserves sibling apps' exact storage schemas:
 * - llm-explainer:         localStorage['llm-explainer-completed-v1'] => { ch1: true, ... }
 * - heterospec--explainer: localStorage['heterospec-completed-v1']    => ['ch1', ...]
 */

import { MODULES } from '../data/portalData.js';

export const LLM_KEY = 'llm-explainer-completed-v1';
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
  const llmRaw = safeReadJson(LLM_KEY, {});
  const hsRaw = safeReadJson(HETEROSPEC_KEY, []);

  const llmSet = new Set();
  if (llmRaw && typeof llmRaw === 'object' && !Array.isArray(llmRaw)) {
    Object.entries(llmRaw).forEach(([chId, val]) => {
      if (val) llmSet.add(chId);
    });
  }

  const hsSet = new Set();
  if (Array.isArray(hsRaw)) {
    hsRaw.forEach((chId) => {
      if (typeof chId === 'string' && chId) hsSet.add(chId);
    });
  }

  return {
    'llm-explainer': llmSet,
    heterospec: hsSet,
  };
}

export function writeModuleChapterToggle(moduleId, chapterId, currentMap) {
  const next = {
    'llm-explainer': new Set(currentMap['llm-explainer']),
    heterospec: new Set(currentMap.heterospec),
  };

  const target = next[moduleId];
  if (!target) return next;

  if (target.has(chapterId)) {
    target.delete(chapterId);
  } else {
    target.add(chapterId);
  }

  if (moduleId === 'llm-explainer') {
    const obj = {};
    target.forEach((id) => {
      obj[id] = true;
    });
    safeWriteJson(LLM_KEY, obj);
  } else if (moduleId === 'heterospec') {
    safeWriteJson(HETEROSPEC_KEY, Array.from(target));
  }

  return next;
}

export function clearAllProgress() {
  safeWriteJson(LLM_KEY, {});
  safeWriteJson(HETEROSPEC_KEY, []);
  return {
    'llm-explainer': new Set(),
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
