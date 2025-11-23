import { api } from './api';
import type { Task, TaskFormData, AuditLog, PageResponse, ApiResponse } from '../types';
import { TaskStatus, TaskPriority } from '../types';

export const taskService = {
  // Get all tasks with pagination and filters
  getTasks: async (
    page: number = 0,
    size: number = 5,
    search?: string,
    status?: TaskStatus,
    priority?: TaskPriority
  ) => {
    const params: Record<string, string | number> = { page, size };
    if (search) params.search = search;
    if (status) params.status = status;
    if (priority) params.priority = priority;

    const response = await api.get<ApiResponse<PageResponse<Task>>>('/tasks', { params });
    return response.data;
  },

  
  getTaskById: async (id: string) => {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data;
  },

  
  createTask: async (data: TaskFormData) => {
    const response = await api.post<ApiResponse<Task>>('/tasks', data);
    return response.data;
  },

  
  updateTask: async (id: string, data: Partial<TaskFormData>) => {
    const response = await api.put<ApiResponse<Task>>(`/tasks/${id}`, data);
    return response.data;
  },

  
  deleteTask: async (id: string) => {
    const response = await api.delete<ApiResponse<void>>(`/tasks/${id}`);
    return response.data;
  },

  
  getAuditLogs: async (page: number = 0, size: number = 10) => {
    const response = await api.get<ApiResponse<PageResponse<AuditLog>>>('/logs', {
      params: { page, size },
    });
    return response.data;
  },
};