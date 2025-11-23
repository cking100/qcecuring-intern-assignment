import { AlertTriangle } from 'lucide-react';
import React from 'react';
import type { Task } from '../../types';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Modal';
import './DeleteConfirmDialog.css';


interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  task: Task | null;
  loading?: boolean;
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  task,
  loading,
}) => {
  const handleConfirm = async () => {
    await onConfirm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Task"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirm} disabled={loading}>
            {loading ? 'Deleting...' : 'Delete Task'}
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
        <AlertTriangle size={24} style={{ color: 'var(--danger)', flexShrink: 0 }} />
        <div>
          <p style={{ marginBottom: 'var(--spacing-sm)', fontWeight: 500 }}>
            Are you sure you want to delete this task?
          </p>
          {task && (
            <div
              style={{
                padding: 'var(--spacing-md)',
                backgroundColor: 'var(--gray-50)',
                borderRadius: 'var(--radius-md)',
                marginTop: 'var(--spacing-md)',
              }}
            >
              <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{task.title}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                {task.description || 'No description'}
              </p>
            </div>
          )}
          <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginTop: 'var(--spacing-md)' }}>
            This action cannot be undone.
          </p>
        </div>
      </div>
    </Modal>
  );
};