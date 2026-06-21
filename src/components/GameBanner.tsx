const games = [
  {
    label: 'BLACK OPS 7',
    background: 'https://assets.codmunity.gg/optimized/BO7-Background.webp',
    active: true,
  },
  {
    label: 'Warzone',
    background: 'https://assets.codmunity.gg/optimized/Warzone-Background.webp',
    active: false,
  },
  {
    label: 'Black Ops 6',
    background: 'https://assets.codmunity.gg/optimized/Black-Ops-6-Background.webp',
    active: false,
  },
  {
    label: 'MW3',
    background: 'https://assets.codmunity.gg/optimized/MW3-Background.webp',
    active: false,
  },
  {
    label: 'MW2',
    background: 'https://assets.codmunity.gg/optimized/MW2-Background.webp',
    active: false,
  },
  {
    label: 'MW19',
    background: 'https://assets.codmunity.gg/optimized/mw19-Background-150070.webp',
    active: false,
  },
];

export function GameBanner() {
  return (
    <section className="game-selector" aria-label="Game selector">
      {games.map((game) => (
        <button
          className={game.active ? 'game-card game-card--active' : 'game-card'}
          type="button"
          key={game.label}
          aria-current={game.active ? 'true' : undefined}
        >
          <span className="game-card__image" style={{ backgroundImage: `url("${game.background}")` }} />
          <strong>{game.label}</strong>
        </button>
      ))}
    </section>
  );
}
