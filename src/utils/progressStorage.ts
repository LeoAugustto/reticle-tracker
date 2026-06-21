export const PROGRESS_STORAGE_KEY = 'codmunity-reticle-tracker-progress-v1';

export type ProgressMap = Record<string, true>;

export function pruneProgress(progress: ProgressMap, validKeys: Set<string>): ProgressMap {
  return Object.fromEntries(
    Object.entries(progress).filter(([key, value]) => value === true && validKeys.has(key)),
  ) as ProgressMap;
}

export function loadProgress(validKeys: Set<string>): ProgressMap {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {};
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    return pruneProgress(parsed as ProgressMap, validKeys);
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}
