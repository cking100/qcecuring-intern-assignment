
import React from 'react';
import { TaskStatus, TaskPriority } from '../types';

// ── Status Badge 
interface StatusBadgeProps {
  status: TaskStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getClass = () => {
    switch (status) {
      case TaskStatus.TODO:
        return 'badge badge-status-todo';
      case TaskStatus.IN_PROGRESS:
        return 'badge badge-status-in-progress';
      case TaskStatus.DONE:
        return 'badge badge-status-completed';
      default:
        return 'badge';
    }
  };

  const label = status === TaskStatus.TODO ? 'To Do' : status === TaskStatus.IN_PROGRESS ? 'In Progress' : 'Done';

  return <span className={getClass()}>{label}</span>;
};

// ── Priority Badge ───────────────────────────────────────────────────────────
interface PriorityBadgeProps {
  priority: TaskPriority;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const getClass = () => {
    switch (priority) {
      case TaskPriority.LOW:
        return 'badge badge-priority-low';
      case TaskPriority.MEDIUM:
        return 'badge badge-priority-medium';
      case TaskPriority.HIGH:
        return 'badge badge-priority-high';
      default:
        return 'badge';
    }
  };

  return <span className={getClass()}>{priority}</span>;
};

// ── NEW: ActionBadge – Perfect for Audit Logs ("Created", "Updated", etc.) ─────
type ActionType = 'CREATED' | 'UPDATED' | 'DELETED' | 'STATUS_CHANGED' | 'PRIORITY_CHANGED' | 'ASSIGNED' | string;

interface ActionBadgeProps {
  action: ActionType;
}

export const ActionBadge: React.FC<ActionBadgeProps> = ({ action }) => {
  const normalized = action.toUpperCase();

  const getClass = () => {
    switch (normalized) {
      case 'CREATED':
        return 'badge badge-action-created';
      case 'UPDATED':
      case 'STATUS_CHANGED':
      case 'PRIORITY_CHANGED':
        return 'badge badge-action-updated';
      case 'DELETED':
        return 'badge badge-action-deleted';
      case 'ASSIGNED':
        return 'badge badge-action-assigned';
      default:
        return 'badge badge-action-default';
    }
  };

  return <span className={getClass()}>{action}</span>;
};