export type ReticleGrind =
  | 'bo7-multi'
  | 'bo7-zombies'
  | 'bo7-coop-campaign'
  | 'bo7-warzone';

export type Reticle = {
  id: string;
  name: string;
  opticName: string;
  challenge: string;
  grind: ReticleGrind;
  image?: string;
  order?: number;
  key: string;
};

export type ModeTab = 'all' | ReticleGrind;

export const MODE_ORDER: ReticleGrind[] = [
  'bo7-multi',
  'bo7-zombies',
  'bo7-coop-campaign',
  'bo7-warzone',
];

export const MODE_LABELS: Record<ReticleGrind, string> = {
  'bo7-multi': 'Multiplayer',
  'bo7-zombies': 'Zombies',
  'bo7-coop-campaign': 'Campaign',
  'bo7-warzone': 'Warzone',
};
