import React, { useState } from 'react';
import { Edit2, Trash2, Clock, AlertCircle } from 'lucide-react';
import type { Task } from '../types';
import { TaskStatus, TaskPriority } from '../types';
import { PriorityBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatDate } from '../utils/formatDate';
import './kanbanBoard.css';
interface KanbanBoardProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (taskId: number | string, newStatus: TaskStatus) => void;
  loading?: boolean;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  loading,
}) => {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const columns = [
    { status: TaskStatus.TODO, title: 'To Do', color: '#6b7280' },
    { status: TaskStatus.IN_PROGRESS, title: 'In Progress', color: '#f59e0b' },
    { status: TaskStatus.DONE, title: 'Done', color: '#10b981' },
  ];

  const getTasksByStatus = (status: TaskStatus) =>
    tasks.filter((task) => task.status === status);

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id.toString());
    setDraggedTask(task);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(null);

    if (draggedTask && draggedTask.status !== status) {
      onStatusChange(draggedTask.id, status);
    }

    setDraggedTask(null);
  };

  const getPriorityIcon = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.HIGH:
        return <AlertCircle size={14} className="priority-icon-high" />;
      case TaskPriority.MEDIUM:
        return <AlertCircle size={14} className="priority-icon-medium" />;
      case TaskPriority.LOW:
        return <AlertCircle size={14} className="priority-icon-low" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="kanban-loading">
        <div className="spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="kanban-board">
      {columns.map((column) => {
        const columnTasks = getTasksByStatus(column.status);
        const isDragOver = dragOverColumn === column.status;

        return (
          <div
            key={column.status}
            className={`kanban-column ${isDragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, column.status)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <div className="kanban-column-header">
              <div className="kanban-column-title">
                <div
                  className="kanban-column-indicator"
                  style={{ backgroundColor: column.color }}
                />
                <h3>{column.title}</h3>
                <span className="kanban-column-count">{columnTasks.length}</span>
              </div>
            </div>

            <div className="kanban-column-content">
              {columnTasks.length === 0 ? (
                <div className="kanban-empty">
                  <p>No tasks</p>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`kanban-card ${
                      draggedTask?.id === task.id ? 'dragging' : ''
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="kanban-card-header">
                      <div className="kanban-card-priority">
                        <PriorityBadge priority={task.priority} />
                        <span className="priority-icon">{getPriorityIcon(task.priority)}</span>
                      </div>
                      <div className="kanban-card-actions">
                        <Button size="sm" variant="ghost" onClick={() => onEdit(task)}>
                          <Edit2 size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="delete-btn"
                          onClick={() => onDelete(task)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>

                    <div className="kanban-card-body">
                      <h4 className="kanban-card-title">{task.title}</h4>
                      {task.description && (
                        <p className="kanban-card-description">{task.description}</p>
                      )}
                    </div>

                    <div className="kanban-card-footer">
                      <Clock size={12} />
                      <span className="task-date">{formatDate(task.createdAt)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
