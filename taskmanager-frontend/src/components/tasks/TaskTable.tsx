import { Edit2, Trash2 } from 'lucide-react';
import React from 'react';
import type { Task } from '../../types';
import { PriorityBadge, StatusBadge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { EmptyState } from '../../ui/EmptyState';
import { formatDate } from '../../utils/formatDate';
import './TaskTable.css';

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  loading?: boolean;
}

export const TaskTable: React.FC<TaskTableProps> = ({ tasks, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="card">
        <EmptyState
          icon="📋"
          title="No tasks found"
          description="Create your first task to get started!"
        />
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: '50px' }}>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th style={{ width: '120px' }}>Status</th>
            <th style={{ width: '100px' }}>Priority</th>
            <th style={{ width: '180px' }}>Created At</th>
            <th style={{ width: '150px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr key={task.id}>
              <td>{index + 1}</td>
              <td>
                <strong>{task.title}</strong>
              </td>
              <td>
                <div
                  style={{
                    maxWidth: '300px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                  title={task.description}
                >
                  {task.description || '-'}
                </div>
              </td>
              <td>
                <StatusBadge status={task.status} />
              </td>
              <td>
                <PriorityBadge priority={task.priority} />
              </td>
              <td>
                <span style={{ fontSize: '0.813rem', color: 'var(--gray-600)' }}>
                  {formatDate(task.createdAt)}
                </span>
              </td>
              <td>
                <div className="task-actions">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(task)}
                    title="Edit task"
                  >
                    <Edit2 size={14} />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(task)}
                    title="Delete task"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};