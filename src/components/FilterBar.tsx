import type { Filter } from '../types';

interface Props {
  filter: Filter;
  activeCount: number;
  completedCount: number;
  onFilterChange: (f: Filter) => void;
  onClearCompleted: () => void;
}

export function FilterBar({ filter, activeCount, completedCount, onFilterChange, onClearCompleted }: Props) {
  const tabs: { value: Filter; label: string }[] = [
    { value: 'all', label: '전체' },
    { value: 'active', label: '진행 중' },
    { value: 'completed', label: '완료' },
  ];

  return (
    <div className="filter-bar">
      <span className="filter-bar__count">{activeCount}개 남음</span>
      <div className="filter-bar__tabs">
        {tabs.map(t => (
          <button
            key={t.value}
            className={`filter-bar__tab ${filter === t.value ? 'filter-bar__tab--active' : ''}`}
            onClick={() => onFilterChange(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="filter-bar__clear" onClick={onClearCompleted}>
          완료 삭제 ({completedCount})
        </button>
      )}
    </div>
  );
}
