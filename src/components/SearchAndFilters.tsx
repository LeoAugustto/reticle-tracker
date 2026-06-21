import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search, SlidersHorizontal } from 'lucide-react';
import type { SortOption, StatusFilter } from '../App';

type SearchAndFiltersProps = {
  searchTerm: string;
  statusFilter: StatusFilter;
  sortOption: SortOption;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onSortChange: (value: SortOption) => void;
};

const statusOptions: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'not-started', label: 'Not Started' },
  { value: 'started', label: 'Started' },
  { value: 'completed', label: 'Completed' },
];

const sortOptions: Array<{ value: SortOption; label: string }> = [
  { value: 'least', label: 'Least Reticles' },
  { value: 'most', label: 'Most Reticles' },
  { value: 'az', label: 'A-Z' },
  { value: 'za', label: 'Z-A' },
];
const fallbackSortOption: { value: SortOption; label: string } = { value: 'least', label: 'Least Reticles' };

export function SearchAndFilters({
  searchTerm,
  statusFilter,
  sortOption,
  onSearchChange,
  onStatusChange,
  onSortChange,
}: SearchAndFiltersProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const selectedSort = sortOptions.find((option) => option.value === sortOption) ?? fallbackSortOption;

  useEffect(() => {
    if (!sortOpen) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      if (!sortRef.current?.contains(event.target as Node)) {
        setSortOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSortOpen(false);
      }
    }

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [sortOpen]);

  function handleSortChange(value: SortOption) {
    onSortChange(value);
    setSortOpen(false);
  }

  return (
    <section className="control-panel" aria-label="Search and filters">
      <label className="search-field">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search reticles, optics, or challenges"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <div className="status-filter" aria-label="Status filter">
        <div className="segmented">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              className={statusFilter === option.value ? 'segmented__button is-active' : 'segmented__button'}
              type="button"
              onClick={() => onStatusChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sort-dropdown" ref={sortRef}>
        <button
          className={sortOpen ? 'sort-dropdown__button is-open' : 'sort-dropdown__button'}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={sortOpen}
          onClick={() => setSortOpen((current) => !current)}
        >
          <SlidersHorizontal size={15} />
          <span>{selectedSort.label}</span>
          <ChevronDown size={15} />
        </button>

        {sortOpen ? (
          <div className="sort-dropdown__menu" role="listbox" aria-label="Sort reticles">
            {sortOptions.map((option) => (
              <button
                className={sortOption === option.value ? 'sort-dropdown__option is-active' : 'sort-dropdown__option'}
                type="button"
                role="option"
                aria-selected={sortOption === option.value}
                key={option.value}
                onClick={() => handleSortChange(option.value)}
              >
                <span>{option.label}</span>
                {sortOption === option.value ? <Check size={14} /> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
