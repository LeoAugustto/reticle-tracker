import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { opticIcons } from '../data/opticIcons';
import type { ModeTab, Reticle } from '../types/reticle';
import { MODE_LABELS, MODE_ORDER } from '../types/reticle';
import type { ProgressMap } from '../utils/progressStorage';
import { getProgressStats } from '../utils/stats';
import { ProgressBar } from './ProgressBar';
import { ReticleRow } from './ReticleRow';

type OpticCardProps = {
  opticName: string;
  reticles: Reticle[];
  visibleReticles: Reticle[];
  activeMode: ModeTab;
  expanded: boolean;
  progress: ProgressMap;
  onToggleExpanded: (opticName: string) => void;
  onReticleToggle: (reticle: Reticle, completed: boolean) => void;
  onMarkAll: (reticles: Reticle[]) => void;
};

export function OpticCard({
  opticName,
  reticles,
  visibleReticles,
  activeMode,
  expanded,
  progress,
  onToggleExpanded,
  onReticleToggle,
  onMarkAll,
}: OpticCardProps) {
  const stats = getProgressStats(reticles, progress);
  const iconSource = opticIcons[opticName];
  const [showIcon, setShowIcon] = useState(Boolean(iconSource));

  useEffect(() => {
    setShowIcon(Boolean(iconSource));
  }, [iconSource]);

  const statusLabel =
    stats.total > 0 && stats.completed === stats.total
      ? 'Completed'
      : stats.completed > 0
        ? 'Started'
        : 'Not Started';
  const groupedReticles =
    activeMode === 'all'
      ? MODE_ORDER.map((mode) => ({
          mode,
          reticles: visibleReticles.filter((reticle) => reticle.grind === mode),
        })).filter((group) => group.reticles.length > 0)
      : [
          {
            mode: activeMode,
            reticles: visibleReticles,
          },
        ];

  return (
    <article className={expanded ? 'optic-card optic-card--expanded' : 'optic-card'}>
      <div className="optic-card__click-zone" onClick={() => onToggleExpanded(opticName)}>
        <div className="optic-card__header">
          <div className="optic-card__identity">
            <span className="optic-card__icon">
              {iconSource && showIcon ? (
                <img src={iconSource} alt={`${opticName} optic`} loading="lazy" onError={() => setShowIcon(false)} />
              ) : null}
            </span>
            <div>
              <span className="optic-card__status">{statusLabel}</span>
              <h3>{opticName}</h3>
            </div>
          </div>
        </div>

        <div className="optic-card__progress">
          <div>
            <strong>
              {stats.completed} / {stats.total}
            </strong>
            <span>{stats.percentage}%</span>
          </div>
          <ProgressBar stats={stats} />
        </div>
      </div>

      <div className="optic-card__actions">
        <button className="small-button small-button--mark" type="button" onClick={() => onMarkAll(reticles)}>
          <CheckCircle2 size={15} />
          Mark all
        </button>
      </div>

      {expanded ? (
        <div className="optic-card__reticles">
          {groupedReticles.map((group) => (
            <section className="reticle-group" key={group.mode}>
              {activeMode === 'all' ? (
                <div className="reticle-group__header">
                  <h4>{MODE_LABELS[group.mode]}</h4>
                  <button
                    className="small-button small-button--mark"
                    type="button"
                    onClick={() => onMarkAll(group.reticles)}
                  >
                    <CheckCircle2 size={14} />
                    Mark all
                  </button>
                </div>
              ) : null}
              <div className="reticle-list">
                {group.reticles.map((reticle, index) => (
                  <ReticleRow
                    key={`${reticle.key}-${reticle.id}-${index}`}
                    reticle={reticle}
                    completed={Boolean(progress[reticle.key])}
                    onToggle={onReticleToggle}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </article>
  );
}
