'use client';

import React, { memo } from 'react';
import { useData } from '../providers/DataProvider';
import { FilterOptions } from '@/lib/types';

const FilterPanel = memo(function FilterPanel() {
  const { filters, setFilters, data } = useData();

  const categories = Array.from(new Set(data.map((d) => d.category)));

  const handleCategoryToggle = (category: string) => {
    setFilters({
      ...filters,
      categories: filters.categories.includes(category)
        ? filters.categories.filter((c) => c !== category)
        : [...filters.categories, category],
    });
  };

  return (
    <div className="filter-panel">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Categories</label>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                className="rounded"
              />
              <span className="text-sm capitalize">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Value Range: {filters.minValue} - {filters.maxValue}
        </label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="100"
            value={filters.minValue}
            onChange={(e) =>
              setFilters({ ...filters, minValue: Number(e.target.value) })
            }
            className="w-full"
          />
          <input
            type="range"
            min="0"
            max="100"
            value={filters.maxValue}
            onChange={(e) =>
              setFilters({ ...filters, maxValue: Number(e.target.value) })
            }
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
});

export default FilterPanel;

