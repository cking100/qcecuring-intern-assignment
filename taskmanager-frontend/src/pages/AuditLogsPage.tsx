import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import type { AuditLog } from '../types/index';
import { taskService } from '../services/taskService';

import {AuditLogTable} from '../components/audit/AuditLogTable';
import {Pagination} from '../components/tasks/Pagination';
import { Button } from '../ui/Button';
import './AuditLogsPage.css';
export const AuditLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const pageSize = 10;

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const response = await taskService.getAuditLogs(page, pageSize);
      setLogs(response.data.content);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
    } catch (error) {
      console.error('Failed to fetch audit logs:', error);
      alert('Failed to load audit logs. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  return (
    <>
      <div style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ marginBottom: '0.5rem' }}>Audit Logs</h2>
          <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
            Track all task operations and changes
          </p>
        </div>
        <Button variant="outline" onClick={fetchLogs}>
          <RefreshCw size={16} />
          Refresh
        </Button>
      </div>

      <AuditLogTable logs={logs} loading={loading} />

      {!loading && totalPages > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalElements={totalElements}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      )}
    </>
  );
};