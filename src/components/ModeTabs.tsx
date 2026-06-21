import type { ModeTab } from '../types/reticle';
import { MODE_LABELS, MODE_ORDER } from '../types/reticle';

type ModeTabsProps = {
  activeMode: ModeTab;
  onChange: (mode: ModeTab) => void;
};

export function ModeTabs({ activeMode, onChange }: ModeTabsProps) {
  const tabs: Array<{ value: ModeTab; label: string }> = [
    {
      value: 'all',
      label: 'All',
    },
    ...MODE_ORDER.map((mode) => ({
      value: mode,
      label: MODE_LABELS[mode],
    })),
  ];

  return (
    <nav className="mode-tabs" aria-label="Reticle modes">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={activeMode === tab.value ? 'mode-tabs__button is-active' : 'mode-tabs__button'}
          type="button"
          onClick={() => onChange(tab.value)}
        >
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
