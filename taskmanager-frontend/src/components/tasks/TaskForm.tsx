import React, { useEffect, useState } from 'react';
import { 
  TaskPriority,
  TaskStatus,
  type Task, 
  type TaskFormData} from '../../types';

import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Modal } from '../../ui/Modal';
import { Select } from '../../ui/Select';
import { Textarea } from '../../ui/Textarea';

// Import security utilities
import { validateTask, sanitizeInput, } from '../../validation';

import './TaskForm.css';

// Add this CSS to your TaskForm.css file:
/*
.form-error-banner {
  background-color: var(--danger-light);
  border: 1px solid var(--danger);
  border-radius: var(--radius-md);
  padding: 1rem;
  margin-bottom: var(--spacing-md);
  color: var(--gray-900);
}

.form-error-banner strong {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--danger);
  font-weight: 600;
}

.form-error-banner ul {
  margin: 0;
  padding-left: 1.25rem;
  list-style: disc;
}

.form-error-banner li {
  margin: 0.25rem 0;
  font-size: 0.875rem;
  color: var(--gray-700);
}
*/

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => Promise<void>;
  task?: Task | null;
}

export const TaskForm: React.FC<TaskFormProps> = ({ isOpen, onClose, onSubmit, task }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
  });
  
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (task) {
      // Sanitize data when loading into form (defense in depth)
      setFormData({
        title: sanitizeInput(task.title),
        description: sanitizeInput(task.description),
        status: task.status,
        priority: task.priority,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
      });
    }
    setErrors([]);
  }, [task, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Step 1: Sanitize all user input to prevent XSS attacks
    const sanitizedData = {
      ...formData,
      title: sanitizeInput(formData.title),
      description: sanitizeInput(formData.description),
    };

    // Step 2: Validate input using centralized validation utility
    const validation = validateTask(sanitizedData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Clear errors if validation passed
    setErrors([]);

    // Step 3: Submit sanitized and validated data
    setLoading(true);
    try {
      await onSubmit(sanitizedData);
      onClose();
    } catch (error) {
      // Error is handled in parent component (TasksPage)
      // This prevents duplicate error handling
      console.error('Form submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.DONE, label: 'Done' },
  ];

  const priorityOptions = [
    { value: TaskPriority.LOW, label: 'Low' },
    { value: TaskPriority.MEDIUM, label: 'Medium' },
    { value: TaskPriority.HIGH, label: 'High' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? 'Edit Task' : 'Create New Task'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {/* Display validation errors */}
          {errors.length > 0 && (
            <div className="form-error-banner">
              <strong>Please fix the following errors:</strong>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <Input
            label="Title *"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            maxLength={100}
            required
          />

          <Textarea
            label="Description"
            placeholder="Enter task description (optional)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            maxLength={500}
            rows={4}
          />

          <Select
            label="Status"
            options={statusOptions}
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as TaskStatus })}
          />

          <Select
            label="Priority"
            options={priorityOptions}
            value={formData.priority}
            onChange={(e) =>
              setFormData({ ...formData, priority: e.target.value as TaskPriority })
            }
          />
        </div>
      </form>
    </Modal>
  );
};