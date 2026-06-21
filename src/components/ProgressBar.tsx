import type { ProgressStats } from '../utils/stats';

type ProgressBarProps = {
  stats: ProgressStats;
  tone?: 'green' | 'yellow';
};

export function ProgressBar({ stats, tone = 'green' }: ProgressBarProps) {
  return (
    <div className="progress-bar" aria-label={`${stats.percentage}% complete`}>
      <div
        className={`progress-bar__fill progress-bar__fill--${tone}`}
        style={{ width: `${stats.percentage}%` }}
      />
    </div>
  );
}
