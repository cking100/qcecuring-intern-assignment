package com.example.qcecuring.taskmanager.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.qcecuring.taskmanager.dto.PageResponse;
import com.example.qcecuring.taskmanager.dto.TaskRequestDto;
import com.example.qcecuring.taskmanager.dto.TaskResponseDto;
import com.example.qcecuring.taskmanager.entity.AuditLog;
import com.example.qcecuring.taskmanager.entity.Task;
import com.example.qcecuring.taskmanager.enums.AuditAction;
import com.example.qcecuring.taskmanager.enums.TaskPriority;
import com.example.qcecuring.taskmanager.enums.TaskStatus;
import com.example.qcecuring.taskmanager.exception.ResourceNotFoundException;
import com.example.qcecuring.taskmanager.repository.AuditLogRepository;
import com.example.qcecuring.taskmanager.repository.TaskRepository;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class TaskService {
    
    private final TaskRepository taskRepository;
    private final AuditLogRepository auditLogRepository;
    private final HttpServletRequest request;
    
    // Get all tasks with pagination and filtering
    public PageResponse<TaskResponseDto> getAllTasks(
            int page, 
            int size, 
            String search,
            TaskStatus status,
            TaskPriority priority) {
        
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Task> taskPage;
        
        if (search != null && !search.isEmpty()) {
            taskPage = taskRepository.searchTasks(search, pageable);
        } else if (status != null) {
            taskPage = taskRepository.findByStatus(status, pageable);
        } else if (priority != null) {
            taskPage = taskRepository.findByPriority(priority, pageable);
        } else {
            taskPage = taskRepository.findAll(pageable);
        }
        
        List<TaskResponseDto> content = taskPage.getContent()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
        
        return new PageResponse<>(
                content,
                taskPage.getNumber(),
                taskPage.getSize(),
                taskPage.getTotalElements(),
                taskPage.getTotalPages(),
                taskPage.isLast()
        );
    }
    
    // Create new task
    @Transactional
    public TaskResponseDto createTask(TaskRequestDto requestDto) {
        Task task = new Task();
        task.setTitle(sanitizeInput(requestDto.getTitle()));
        task.setDescription(sanitizeInput(requestDto.getDescription()));
        task.setStatus(requestDto.getStatus() != null ? requestDto.getStatus() : TaskStatus.TODO);
        task.setPriority(requestDto.getPriority() != null ? requestDto.getPriority() : TaskPriority.MEDIUM);
        
        Task savedTask = taskRepository.save(task);
        
        // Create audit log
        Map<String, Object> content = new HashMap<>();
        content.put("title", savedTask.getTitle());
        content.put("description", savedTask.getDescription());
        content.put("status", savedTask.getStatus().toString());
        content.put("priority", savedTask.getPriority().toString());
        
        createAuditLog(AuditAction.CREATE, savedTask.getId(), content);
        
        log.info("Task created with ID: {}", savedTask.getId());
        return mapToDto(savedTask);
    }
    
    // Update task
    @Transactional
    public TaskResponseDto updateTask(UUID id, TaskRequestDto requestDto) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        
        Map<String, Object> changes = new HashMap<>();
        
        // Track only changed fields
        if (requestDto.getTitle() != null && !requestDto.getTitle().equals(task.getTitle())) {
            task.setTitle(sanitizeInput(requestDto.getTitle()));
            changes.put("title", task.getTitle());
        }
        
        if (requestDto.getDescription() != null && !requestDto.getDescription().equals(task.getDescription())) {
            task.setDescription(sanitizeInput(requestDto.getDescription()));
            changes.put("description", task.getDescription());
        }
        
        if (requestDto.getStatus() != null && !requestDto.getStatus().equals(task.getStatus())) {
            task.setStatus(requestDto.getStatus());
            changes.put("status", task.getStatus().toString());
        }
        
        if (requestDto.getPriority() != null && !requestDto.getPriority().equals(task.getPriority())) {
            task.setPriority(requestDto.getPriority());
            changes.put("priority", task.getPriority().toString());
        }
        
        Task updatedTask = taskRepository.save(task);
        
        // Create audit log with only changed fields
        if (!changes.isEmpty()) {
            createAuditLog(AuditAction.UPDATE, updatedTask.getId(), changes);
        }
        
        log.info("Task updated with ID: {}", updatedTask.getId());
        return mapToDto(updatedTask);
    }
    
    // Delete task
    @Transactional
    public void deleteTask(UUID id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        
        taskRepository.delete(task);
        
        // Create audit log with empty content for delete
        createAuditLog(AuditAction.DELETE, id, null);
        
        log.info("Task deleted with ID: {}", id);
    }
    
    // Helper: Create audit log
    private void createAuditLog(AuditAction action, UUID taskId, Map<String, Object> content) {
        AuditLog auditLog = new AuditLog();
        auditLog.setAction(action);
        auditLog.setTaskId(taskId);
        auditLog.setUpdatedContent(content);
        auditLog.setUser("admin");
        auditLog.setIpAddress(getClientIp());
        
        auditLogRepository.save(auditLog);
    }
    
    // Helper: Get client IP address
    private String getClientIp() {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0];
        }
        return request.getRemoteAddr();
    }
    
    // Helper: Sanitize input (remove HTML tags)
    private String sanitizeInput(String input) {
        if (input == null) return null;
        return input.replaceAll("<[^>]*>", "").trim();
    }
    
    // Helper: Map entity to DTO
    private TaskResponseDto mapToDto(Task task) {
        return new TaskResponseDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getPriority(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}