import type { ReticleGrind } from '../types/reticle';
import { MODE_LABELS, MODE_ORDER } from '../types/reticle';
import type { ProgressStats } from '../utils/stats';
import { ProgressBar } from './ProgressBar';

type TotalProgressionProps = {
  total: ProgressStats;
  modes: Record<ReticleGrind, ProgressStats>;
};

export function TotalProgression({ total, modes }: TotalProgressionProps) {
  return (
    <section className="total-progression" aria-label="Total Reticle Progression">
      <div className="total-progression__main">
        <div>
          <span className="section-kicker">Overall Progress</span>
          <h2>Total Reticle Progression</h2>
        </div>
        <div className="total-progression__numbers">
          <strong>
            {total.completed} / {total.total}
          </strong>
          <span>{total.percentage}%</span>
        </div>
      </div>
      <ProgressBar stats={total} />
      <div className="total-progression__modes">
        {MODE_ORDER.map((mode) => (
          <div className="total-progression__mode" key={mode}>
            <span>{MODE_LABELS[mode]}</span>
            <strong>
              {modes[mode].completed} / {modes[mode].total}
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}
