import {
  MODE_LABELS,
  MODE_ORDER,
  type ModeTab,
  type Reticle,
  type ReticleGrind,
} from '../types/reticle';
import type { ProgressMap } from './progressStorage';

export type ProgressStats = {
  completed: number;
  total: number;
  percentage: number;
};

export type OpticModeCounts = Record<ReticleGrind, number>;

export type DataHealth = {
  totalReticles: number;
  totalUniqueOptics: number;
  reticlesByMode: OpticModeCounts;
  reticlesByOptic: Array<{
    opticName: string;
    total: number;
    modes: OpticModeCounts;
  }>;
  opticsWithFivePerMode: string[];
  opticsWithTenPerMode: string[];
  inconsistentCounts: Array<{
    opticName: string;
    modes: OpticModeCounts;
  }>;
  missingModes: Array<{
    opticName: string;
    missing: ReticleGrind[];
    modes: OpticModeCounts;
  }>;
  duplicatedKeys: Array<{
    key: string;
    count: number;
  }>;
};

export function getReticlesForMode(reticles: Reticle[], mode: ModeTab): Reticle[] {
  return mode === 'all' ? reticles : reticles.filter((reticle) => reticle.grind === mode);
}

export function getProgressStats(reticles: Reticle[], progress: ProgressMap): ProgressStats {
  const total = reticles.length;
  const completed = reticles.reduce((sum, reticle) => sum + (progress[reticle.key] ? 1 : 0), 0);
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percentage,
  };
}

export function createEmptyModeCounts(): OpticModeCounts {
  return {
    'bo7-multi': 0,
    'bo7-zombies': 0,
    'bo7-coop-campaign': 0,
    'bo7-warzone': 0,
  };
}

export function formatModeCounts(modes: OpticModeCounts): string {
  return MODE_ORDER.map((mode) => `${MODE_LABELS[mode]} ${modes[mode]}`).join(' | ');
}

export function buildDataHealth(reticles: Reticle[]): DataHealth {
  const reticlesByMode = createEmptyModeCounts();
  const opticMap = new Map<string, { total: number; modes: OpticModeCounts }>();
  const keyMap = new Map<string, number>();

  reticles.forEach((reticle) => {
    reticlesByMode[reticle.grind] += 1;
    keyMap.set(reticle.key, (keyMap.get(reticle.key) ?? 0) + 1);

    const optic = opticMap.get(reticle.opticName) ?? {
      total: 0,
      modes: createEmptyModeCounts(),
    };

    optic.total += 1;
    optic.modes[reticle.grind] += 1;
    opticMap.set(reticle.opticName, optic);
  });

  const reticlesByOptic = Array.from(opticMap.entries())
    .map(([opticName, value]) => ({
      opticName,
      total: value.total,
      modes: value.modes,
    }))
    .sort((a, b) => a.opticName.localeCompare(b.opticName, 'en', { sensitivity: 'base' }));

  const opticsWithFivePerMode: string[] = [];
  const opticsWithTenPerMode: string[] = [];
  const inconsistentCounts: DataHealth['inconsistentCounts'] = [];
  const missingModes: DataHealth['missingModes'] = [];

  reticlesByOptic.forEach((optic) => {
    const counts = MODE_ORDER.map((mode) => optic.modes[mode]);
    const presentCounts = counts.filter((count) => count > 0);
    const missing = MODE_ORDER.filter((mode) => optic.modes[mode] === 0);
    const allModesPresent = missing.length === 0;

    if (allModesPresent && counts.every((count) => count === 5)) {
      opticsWithFivePerMode.push(optic.opticName);
    }

    if (allModesPresent && counts.every((count) => count === 10)) {
      opticsWithTenPerMode.push(optic.opticName);
    }

    if (missing.length > 0) {
      missingModes.push({
        opticName: optic.opticName,
        missing,
        modes: optic.modes,
      });
    }

    if (new Set(presentCounts).size > 1) {
      inconsistentCounts.push({
        opticName: optic.opticName,
        modes: optic.modes,
      });
    }
  });

  const duplicatedKeys = Array.from(keyMap.entries())
    .filter(([, count]) => count > 1)
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key, 'en'));

  return {
    totalReticles: reticles.length,
    totalUniqueOptics: opticMap.size,
    reticlesByMode,
    reticlesByOptic,
    opticsWithFivePerMode,
    opticsWithTenPerMode,
    inconsistentCounts,
    missingModes,
    duplicatedKeys,
  };
}
