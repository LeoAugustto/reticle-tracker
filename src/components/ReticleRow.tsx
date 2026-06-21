import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type { Reticle } from '../types/reticle';
import { MODE_LABELS } from '../types/reticle';

type ReticleRowProps = {
  reticle: Reticle;
  completed: boolean;
  onToggle: (reticle: Reticle, completed: boolean) => void;
};

export function ReticleRow({ reticle, completed, onToggle }: ReticleRowProps) {
  const [imageVisible, setImageVisible] = useState(true);
  const imageSource = getUsableImageSource(reticle.image);

  useEffect(() => {
    setImageVisible(true);
  }, [imageSource]);

  return (
    <article className={completed ? 'reticle-row is-complete' : 'reticle-row'}>
      <label className="reticle-row__check">
        <input
          type="checkbox"
          checked={completed}
          onChange={(event) => onToggle(reticle, event.target.checked)}
        />
        <span aria-hidden="true">
          <Check size={14} />
        </span>
      </label>

      {imageSource && imageVisible ? (
        <img
          className="reticle-row__image"
          src={imageSource}
          alt={`${reticle.name} reticle`}
          loading="lazy"
          onError={() => setImageVisible(false)}
        />
      ) : null}

      <div className="reticle-row__content">
        <div className="reticle-row__titleline">
          <h4>{reticle.name}</h4>
          <div className="reticle-row__chips">
            <span>{MODE_LABELS[reticle.grind]}</span>
            {completed ? <span className="reticle-row__completed-chip">Completed</span> : null}
          </div>
        </div>
        <p>{reticle.challenge || 'Challenge details unavailable'}</p>
      </div>
    </article>
  );
}

function getUsableImageSource(image?: string): string | undefined {
  const value = image?.trim();
  if (!value) {
    return undefined;
  }

  const lower = value.toLowerCase();
  if (lower === 'n/a' || lower === 'na' || lower === 'none' || lower.includes('no image')) {
    return undefined;
  }

  if (
    lower.startsWith('http://') ||
    lower.startsWith('https://') ||
    lower.startsWith('data:image/') ||
    lower.startsWith('/') ||
    lower.startsWith('./') ||
    /\.(avif|gif|jpe?g|png|svg|webp)(\?.*)?$/.test(lower)
  ) {
    return value;
  }

  return undefined;
}
