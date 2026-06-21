import {
  MODE_ORDER,
  type Reticle,
  type ReticleGrind,
} from '../types/reticle';

export type RawReticleRow = Record<string, unknown> & {
  ID?: unknown;
  'Reticle Name'?: unknown;
  OpticName?: unknown;
  Challenge?: unknown;
  ReticleGrind?: unknown;
  Image?: unknown;
  Order?: unknown;
};

const EXCLUDED_OPTICS = new Set(['Iron Sight', 'PrismaTech Affirm 2x']);

export function cellToString(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  return String(value);
}

export function mapReticleGrind(value: unknown): ReticleGrind | undefined {
  const normalized = cellToString(value).trim().toLowerCase().replace(/\s+/g, ' ');

  if (['bo7-multi', 'multiplayer', 'multi', 'mp'].includes(normalized)) {
    return 'bo7-multi';
  }

  if (['bo7-zombies', 'zombies', 'zombie'].includes(normalized)) {
    return 'bo7-zombies';
  }

  if (
    [
      'bo7-coop-campaign',
      'bo7-co-op-campaign',
      'campaign',
      'coop campaign',
      'co-op campaign',
      'co op campaign',
      'endgame',
    ].includes(normalized)
  ) {
    return 'bo7-coop-campaign';
  }

  if (['bo7-warzone', 'warzone', 'wz'].includes(normalized)) {
    return 'bo7-warzone';
  }

  return undefined;
}

export function toOrderNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  const parsed = Number(cellToString(value).trim());
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function createReticleKey(reticle: Pick<Reticle, 'grind' | 'opticName' | 'name' | 'challenge'>): string {
  return `${reticle.grind}|${reticle.opticName}|${reticle.name}|${reticle.challenge}`;
}

export function sortReticles(reticles: Reticle[]): Reticle[] {
  return [...reticles].sort((a, b) => {
    const opticSort = a.opticName.localeCompare(b.opticName, 'en', { sensitivity: 'base' });
    if (opticSort !== 0) {
      return opticSort;
    }

    const modeSort = MODE_ORDER.indexOf(a.grind) - MODE_ORDER.indexOf(b.grind);
    if (modeSort !== 0) {
      return modeSort;
    }

    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
  });
}

export function normalizeReticleRows(rows: RawReticleRow[]): Reticle[] {
  const reticles = rows.flatMap((row, index) => {
    const grind = mapReticleGrind(row.ReticleGrind);
    const opticName = cellToString(row.OpticName);
    const name = cellToString(row['Reticle Name']);
    const challenge = cellToString(row.Challenge);
    const image = cellToString(row.Image).trim();
    const order = toOrderNumber(row.Order);

    if (!grind || !opticName.trim() || !name.trim() || EXCLUDED_OPTICS.has(opticName)) {
      return [];
    }

    const reticleBase = {
      name,
      opticName,
      challenge,
      grind,
    };
    const key = createReticleKey(reticleBase);
    const id = cellToString(row.ID).trim() || `${grind}-${index + 1}`;

    return [
      {
        ...reticleBase,
        id,
        ...(image ? { image } : {}),
        ...(order !== undefined ? { order } : {}),
        key,
      },
    ];
  });

  return sortReticles(reticles);
}
