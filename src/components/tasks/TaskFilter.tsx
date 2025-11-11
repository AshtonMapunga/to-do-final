import React from 'react';
import { STATUS_OPTIONS, SORT_OPTIONS } from '../../utils/constants';
import { Input } from '../commons/Input';
import { Select } from '../commons/Select';
import type { SortField ,SortOrder,TaskFilters as TaskFiltersType} from '../../types/task';

interface TaskFiltersProps {
  filters: TaskFiltersType;
  onFiltersChange: (filters: TaskFiltersType) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
  viewMode: 'table' | 'grid';
  onViewModeChange: (mode: 'table' | 'grid') => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filters,
  onFiltersChange,
  sortField,
  sortOrder,
  onSortChange,
  viewMode,
  onViewModeChange,
}) => {
  const handleFilterChange = (field: keyof TaskFiltersType, value: string) => {
    onFiltersChange({
      ...filters,
      [field]: value,
    });
  };

  const handleSortChange = (value: string) => {
    const [field, order] = value.split('-') as [SortField, SortOrder];
    onSortChange(field, order);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
        <div className="lg:col-span-2">
          <Input
            label="Search Tasks"
            placeholder="Search by title or description..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>

        <div>
          <Input
            label="Filter by Assignee"
            placeholder="Assignee name..."
            value={filters.assignee}
            onChange={(e) => handleFilterChange('assignee', e.target.value)}
          />
        </div>

        <div>
          <Select
            label="Status"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            options={STATUS_OPTIONS}
          />
        </div>

        <div>
          <Select
            label="Sort By"
            value={`${sortField}-${sortOrder}`}
            onChange={(e) => handleSortChange(e.target.value)}
            options={SORT_OPTIONS}
          />
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => onViewModeChange('table')}
            className={`flex-1 px-3 py-2 border rounded-md text-sm font-medium ${
              viewMode === 'table'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Table
          </button>
          <button
            onClick={() => onViewModeChange('grid')}
            className={`flex-1 px-3 py-2 border rounded-md text-sm font-medium ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Grid
          </button>
        </div>
      </div>
    </div>
  );
};