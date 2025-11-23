import React from 'react';
import type { AuditLog } from '../../types';
import { ActionBadge } from '../../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { EmptyState } from '../../ui/EmptyState';

interface AuditLogTableProps {
  logs: AuditLog[];
  loading?: boolean;
}

export const AuditLogTable: React.FC<AuditLogTableProps> = ({ logs, loading }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="card">
        <EmptyState
          icon="📝"
          title="No audit logs found"
          description="Audit logs will appear here when you create, update, or delete tasks."
        />
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: '180px' }}>Timestamp</th>
            <th style={{ width: '120px' }}>Action</th>
            <th style={{ width: '280px' }}>Task ID</th>
            <th>Updated Content</th>
            <th style={{ width: '100px' }}>User</th>
            <th style={{ width: '150px' }}>IP Address</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>
                <span style={{ fontSize: '0.813rem', color: 'var(--gray-600)' }}>
                  {formatDate(log.timestamp)}
                </span>
              </td>
              <td>
                <ActionBadge action={log.action} />
              </td>
              <td>
                <code
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.5rem',
                    backgroundColor: 'var(--gray-100)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {log.taskId}
                </code>
              </td>
              <td>
                {log.updatedContent && Object.keys(log.updatedContent).length > 0 ? (
                  <div
                    style={{
                      maxWidth: '400px',
                      overflow: 'auto',
                    }}
                  >
                    <pre
                      style={{
                        fontSize: '0.75rem',
                        backgroundColor: 'var(--gray-50)',
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        margin: 0,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {JSON.stringify(log.updatedContent, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <span style={{ color: 'var(--gray-400)' }}>-</span>
                )}
              </td>
              <td>{log.user}</td>
              <td>
                <span style={{ fontSize: '0.813rem', color: 'var(--gray-600)' }}>
                  {log.ipAddress || '-'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};