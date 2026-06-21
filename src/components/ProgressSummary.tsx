import type { ReticleGrind } from '../types/reticle';
import { MODE_LABELS, MODE_ORDER } from '../types/reticle';
import { ProgressBar } from './ProgressBar';
import type { ProgressStats } from '../utils/stats';

type ProgressSummaryProps = {
  total: ProgressStats;
  modes: Record<ReticleGrind, ProgressStats>;
};

export function ProgressSummary({ total, modes }: ProgressSummaryProps) {
  const progressItems = [
    { label: 'Total Reticle Progression', stats: total },
    ...MODE_ORDER.map((mode) => ({
      label: MODE_LABELS[mode],
      stats: modes[mode],
    })),
  ];

  return (
    <aside className="progress-panel" aria-label="Progress summary">
      <div className="progress-panel__header">
        <span className="section-kicker">Progression</span>
        <h2>Total Reticle Progression</h2>
      </div>

      <div className="progress-panel__items">
        {progressItems.map((item) => (
          <article
            className={
              item.label === 'Total Reticle Progression'
                ? 'progress-panel__item progress-panel__item--total'
                : 'progress-panel__item'
            }
            key={item.label}
          >
            <div className="progress-panel__item-top">
              <span>{item.label}</span>
              <strong>{item.stats.percentage}%</strong>
            </div>
            <div className="progress-panel__count">
              {item.stats.completed} / {item.stats.total}
            </div>
            <ProgressBar stats={item.stats} />
          </article>
        ))}
      </div>
    </aside>
  );
}
