import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { GameBanner } from './components/GameBanner';
import { PageIntro } from './components/PageIntro';
import { ModeTabs } from './components/ModeTabs';
import { ProgressSummary } from './components/ProgressSummary';
import { SearchAndFilters } from './components/SearchAndFilters';
import { OpticCard } from './components/OpticCard';
import { Footer } from './components/Footer';
import type { ModeTab, Reticle, ReticleGrind } from './types/reticle';
import { MODE_ORDER } from './types/reticle';
import { loadReticles } from './services/reticleData';
import {
  loadProgress,
  pruneProgress,
  saveProgress,
  type ProgressMap,
} from './utils/progressStorage';
import {
  getProgressStats,
  getReticlesForMode,
  type ProgressStats,
} from './utils/stats';

export type StatusFilter = 'all' | 'not-started' | 'started' | 'completed';
export type SortOption = 'least' | 'most' | 'az' | 'za';
type OpticStatus = Exclude<StatusFilter, 'all'>;

type OpticBucket = {
  opticName: string;
  reticles: Reticle[];
  visibleReticles: Reticle[];
  stats: ProgressStats;
  status: OpticStatus;
};

type OpticSection = {
  status: OpticStatus;
  label: string;
  buckets: OpticBucket[];
  showHeading: boolean;
};

const OPTIC_SECTION_ORDER: Array<{ status: OpticStatus; label: string }> = [
  { status: 'started', label: 'Started' },
  { status: 'not-started', label: 'Not Started' },
  { status: 'completed', label: 'Completed' },
];

export default function App() {
  const [reticles, setReticles] = useState<Reticle[]>([]);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [activeMode, setActiveMode] = useState<ModeTab>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('least');
  const [expandedOptics, setExpandedOptics] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void loadLocalData();
  }, []);

  const validKeys = useMemo(() => new Set(reticles.map((reticle) => reticle.key)), [reticles]);

  useEffect(() => {
    if (reticles.length === 0) {
      return;
    }

    setProgress((current) => {
      const storedProgress = Object.keys(current).length > 0 ? current : loadProgress(validKeys);
      const prunedProgress = pruneProgress(storedProgress, validKeys);
      saveProgress(prunedProgress);
      return prunedProgress;
    });
  }, [reticles, validKeys]);

  const summaryStats = useMemo(() => {
    const modes = Object.fromEntries(
      MODE_ORDER.map((mode) => [mode, getProgressStats(getReticlesForMode(reticles, mode), progress)]),
    ) as Record<ReticleGrind, ProgressStats>;

    return {
      total: getProgressStats(reticles, progress),
      modes,
    };
  }, [progress, reticles]);

  const opticSections = useMemo(() => {
    const scopedReticles = getReticlesForMode(reticles, activeMode);
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const visibleReticles = normalizedSearch
      ? scopedReticles.filter((reticle) => {
          const searchable = `${reticle.opticName} ${reticle.name} ${reticle.challenge}`.toLowerCase();
          return searchable.includes(normalizedSearch);
        })
      : scopedReticles;

    const fullBuckets = new Map<string, Reticle[]>();
    const visibleBuckets = new Map<string, Reticle[]>();

    scopedReticles.forEach((reticle) => {
      fullBuckets.set(reticle.opticName, [...(fullBuckets.get(reticle.opticName) ?? []), reticle]);
    });

    visibleReticles.forEach((reticle) => {
      visibleBuckets.set(reticle.opticName, [...(visibleBuckets.get(reticle.opticName) ?? []), reticle]);
    });

    const buckets = Array.from(visibleBuckets.entries()).map(([opticName, visible]) => {
      const opticReticles = fullBuckets.get(opticName) ?? [];
      const stats = getProgressStats(opticReticles, progress);
      return {
        opticName,
        reticles: opticReticles,
        visibleReticles: visible,
        stats,
        status: getOpticStatus(stats),
      };
    });

    if (statusFilter !== 'all') {
      return [
        {
          status: statusFilter,
          label: getStatusLabel(statusFilter),
          buckets: buckets.filter((bucket) => bucket.status === statusFilter).sort(compareOpticBuckets),
          showHeading: false,
        },
      ];
    }

    return OPTIC_SECTION_ORDER.map((section) => ({
      ...section,
      buckets: buckets.filter((bucket) => bucket.status === section.status).sort(compareOpticBuckets),
      showHeading: true,
    })).filter((section) => section.buckets.length > 0);
  }, [activeMode, progress, reticles, searchTerm, sortOption, statusFilter]);

  const opticCount = opticSections.reduce((sum, section) => sum + section.buckets.length, 0);

  async function loadLocalData() {
    setLoading(true);
    const localData = await loadReticles();
    setReticles(localData);
    setLoading(false);
  }

  function setReticlesCompleted(targetReticles: Reticle[], completed: boolean) {
    setProgress((current) => {
      const next: ProgressMap = { ...current };
      targetReticles.forEach((reticle) => {
        if (completed) {
          next[reticle.key] = true;
        } else {
          delete next[reticle.key];
        }
      });

      const prunedProgress = pruneProgress(next, validKeys);
      saveProgress(prunedProgress);
      return prunedProgress;
    });
  }

  function handleReticleToggle(reticle: Reticle, completed: boolean) {
    setReticlesCompleted([reticle], completed);
  }

  function toggleExpanded(opticName: string) {
    setExpandedOptics((current) => {
      const next = new Set(current);
      if (next.has(opticName)) {
        next.delete(opticName);
      } else {
        next.add(opticName);
      }
      return next;
    });
  }

  function compareOpticBuckets(a: OpticBucket, b: OpticBucket) {
    if (sortOption === 'az') {
      return a.opticName.localeCompare(b.opticName, 'en', { sensitivity: 'base' });
    }

    if (sortOption === 'za') {
      return b.opticName.localeCompare(a.opticName, 'en', { sensitivity: 'base' });
    }

    const countSort =
      sortOption === 'least' ? a.stats.completed - b.stats.completed : b.stats.completed - a.stats.completed;

    return countSort || a.opticName.localeCompare(b.opticName, 'en', { sensitivity: 'base' });
  }

  function getOpticStatus(stats: ProgressStats): OpticStatus {
    if (stats.total > 0 && stats.completed === stats.total) {
      return 'completed';
    }

    if (stats.completed > 0) {
      return 'started';
    }

    return 'not-started';
  }

  function getStatusLabel(status: OpticStatus) {
    return OPTIC_SECTION_ORDER.find((section) => section.status === status)?.label ?? status;
  }

  return (
    <AppShell>
      <GameBanner />
      <PageIntro />

      <ModeTabs activeMode={activeMode} onChange={setActiveMode} />

      <div className="main-tracker-layout">
        <section className="tracker-column" aria-label="Reticle tracker list">
          <SearchAndFilters
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            sortOption={sortOption}
            onSearchChange={setSearchTerm}
            onStatusChange={setStatusFilter}
            onSortChange={setSortOption}
          />

          {loading ? (
            <div className="empty-state">Loading reticle data...</div>
          ) : opticCount > 0 ? (
            <div className="optic-sections" aria-label="Optic reticle tracker">
              {opticSections.map((section) => (
                <section className="optic-section" key={section.status}>
                  {section.showHeading ? (
                    <div className="optic-section__header">
                      <h2>
                        {section.label} <span>({section.buckets.length})</span>
                      </h2>
                    </div>
                  ) : null}
                  <div className="optic-grid">
                    {section.buckets.map((bucket) => (
                      <OpticCard
                        key={bucket.opticName}
                        opticName={bucket.opticName}
                        reticles={bucket.reticles}
                        visibleReticles={bucket.visibleReticles}
                        activeMode={activeMode}
                        expanded={expandedOptics.has(bucket.opticName)}
                        progress={progress}
                        onToggleExpanded={toggleExpanded}
                        onReticleToggle={handleReticleToggle}
                        onMarkAll={(items) => setReticlesCompleted(items, true)}
                        onReset={(items) => setReticlesCompleted(items, false)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="empty-state">No reticles match the current filters.</div>
          )}
        </section>

        <ProgressSummary total={summaryStats.total} modes={summaryStats.modes} />
      </div>

      <Footer />
    </AppShell>
  );
}
