'use client';

interface FilterTabsProps {
  filters: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterTabs({
  filters,
  activeFilter,
  onFilterChange,
}: FilterTabsProps) {
  return (
    <div className="flex space-x-2 mb-6 overflow-x-auto">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-6 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
            activeFilter === filter
              ? 'bg-primary text-black'
              : 'bg-gray-900/50 text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

