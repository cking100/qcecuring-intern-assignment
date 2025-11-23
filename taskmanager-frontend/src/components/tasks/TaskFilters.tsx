import { Search, X, Filter } from 'lucide-react';
import { TaskPriority, TaskStatus } from '../../types';
import { Select } from '../../ui/Select';
import './TaskFilters.css';

interface TaskFiltersProps {
  search: string;
  status: TaskStatus | '';
  priority: TaskPriority | '';
  onSearchChange: (value: string) => void;
  onStatusChange: (value: TaskStatus | '') => void;
  onPriorityChange: (value: TaskPriority | '') => void;
  onClearFilters: () => void;
}

export const TaskFilters = ({
  search,
  status,
  priority,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onClearFilters,
}: TaskFiltersProps) => {
  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.DONE, label: 'Done' },
  ];

  const priorityOptions = [
    { value: '', label: 'All Priorities' },
    { value: TaskPriority.LOW, label: 'Low' },
    { value: TaskPriority.MEDIUM, label: 'Medium' },
    { value: TaskPriority.HIGH, label: 'High' },
  ];

  const hasFilters = search || status || priority;

  return (
    <div className="task-filters">
      <div className="filters-header">
        <div className="filters-title-section">
          <Filter size={20} className="filter-icon" />
          <h3 className="filters-title">Filter Tasks</h3>
        </div>
        {hasFilters && (
          <button className="btn-clear-all" onClick={onClearFilters}>
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="filter-item filter-search">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Search tasks by title or description..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {search && (
              <button 
                className="search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="filter-item">
          <label className="filter-label">Status</label>
          <Select
            options={statusOptions}
            value={status}
            onChange={(e) => onStatusChange(e.target.value as TaskStatus | '')}
          />
        </div>

        <div className="filter-item">
          <label className="filter-label">Priority</label>
          <Select
            options={priorityOptions}
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value as TaskPriority | '')}
          />
        </div>
      </div>
    </div>
  );
};