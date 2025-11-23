import { useState, useEffect } from 'react';
import { Plus, RefreshCw, List, LayoutGrid } from 'lucide-react';

import type { Task } from '../types';
import { TaskStatus, TaskPriority } from '../types';
import { taskService } from '../services/taskService';

import { TaskTable } from '../components/tasks/TaskTable';
import { KanbanBoard } from './kanbanBoard';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { DeleteConfirmDialog } from '../components/tasks/DeleteConfirmDialog';
import { Pagination } from '../components/tasks/Pagination';
import { Button } from '../ui/Button';

import { getSafeErrorMessage, logError } from '../errorHandler';
import { sanitizeInput, validateTask } from '../validation';

import './TasksPage.css';
import './viewtoggle.css';
export const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const pageSize = 10;

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | ''>('');
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await taskService.getTasks(
        page,
        pageSize,
        search,
        statusFilter || undefined,
        priorityFilter || undefined
      );

      setTasks(res.data.content);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch (err) {
      alert(getSafeErrorMessage(err));
      logError(err, 'fetchTasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page, search, statusFilter, priorityFilter]);

  const stats = {
    total: totalElements,
    todo: tasks.filter(t => t.status === TaskStatus.TODO).length,
    inProgress: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
    done: tasks.filter(t => t.status === TaskStatus.DONE).length,
  };

  return (
    <div className="page-container">

      <div className="header-bar">
        <div className="header-inner">
          <div className="header-left">
            <h1 className="page-title">Tasks</h1>
            <p className="page-subtitle">Manage your work, your way</p>
          </div>

          <div className="header-actions">
            <Button variant="outline" size="sm" onClick={fetchTasks}>
              <RefreshCw className="icon-sm" />
              Refresh
            </Button>
            <Button onClick={() => { setSelectedTask(null); setIsFormOpen(true); }}>
              <Plus className="icon-sm" />
              New Task
            </Button>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-grid">
          {[
            { label: 'Total', value: stats.total, color: 'stat-blue' },
            { label: 'To Do', value: stats.todo, color: 'stat-gray' },
            { label: 'In Progress', value: stats.inProgress, color: 'stat-amber' },
            { label: 'Done', value: stats.done, color: 'stat-green' },
          ].map(stat => (
            <div key={stat.label} className="stat-card">
              <p className="stat-label">{stat.label}</p>
              <p className={`stat-value ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="main-section">
        <div className="main-card">

          {/* Filters + View Toggle */}
          <div className="filters-bar">
            <div className="filters-row">

              <TaskFilters
                search={search}
                status={statusFilter}
                priority={priorityFilter}
                onSearchChange={setSearch}
                onStatusChange={setStatusFilter}
                onPriorityChange={setPriorityFilter}
                onClearFilters={() => {
                  setSearch('');
                  setStatusFilter('');
                  setPriorityFilter('');
                  setPage(0);
                }}
              />

              <div className="view-toggle">
                <button
                  onClick={() => setViewMode('table')}
                  className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                >
                  <List />
                  <span>Table</span>
                </button>

                <button
                  onClick={() => setViewMode('kanban')}
                  className={`view-toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
                >
                  <LayoutGrid />
                  <span>Board</span>
                </button>
              </div>

            </div>
          </div>

          <div className="content-area">
            {viewMode === 'table' ? (
              <TaskTable
                tasks={tasks}
                onEdit={(t) => { setSelectedTask(t); setIsFormOpen(true); }}
                onDelete={(t) => { setSelectedTask(t); setIsDeleteOpen(true); }}
                loading={loading}
              />
            ) : (
              <KanbanBoard
                tasks={tasks}
                onEdit={(t) => { setSelectedTask(t); setIsFormOpen(true); }}
                onDelete={(t) => { setSelectedTask(t); setIsDeleteOpen(true); }}
                onStatusChange={async (id, status) => {
                  await taskService.updateTask(id, { status });
                  fetchTasks();
                }}
                loading={loading}
              />
            )}
          </div>

          {/* Pagination */}
          {viewMode === 'table' && !loading && totalPages > 1 && (
            <div className="pagination-area">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                totalElements={totalElements}
                pageSize={pageSize}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <TaskForm
        isOpen={isFormOpen}
        task={selectedTask}
        onClose={() => { setIsFormOpen(false); setSelectedTask(null); }}
        onSubmit={async (data) => {
          const sanitized = {
            ...data,
            title: sanitizeInput(data.title),
            description: sanitizeInput(data.description || ''),
          };

          const validation = validateTask(sanitized);
          if (!validation.isValid) return alert(validation.errors.join('\n'));

          selectedTask
            ? await taskService.updateTask(selectedTask.id, sanitized)
            : await taskService.createTask(sanitized);

          fetchTasks();
          setIsFormOpen(false);
          setSelectedTask(null);
        }}
      />

      <DeleteConfirmDialog
        isOpen={isDeleteOpen}
        task={selectedTask}
        onClose={() => { setIsDeleteOpen(false); setSelectedTask(null); }}
        onConfirm={async () => {
          if (selectedTask) {
            await taskService.deleteTask(selectedTask.id);
            fetchTasks();
            setIsDeleteOpen(false);
            setSelectedTask(null);
          }
        }}
      />
    </div>
  );
};
