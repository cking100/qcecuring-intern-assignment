package com.example.qcecuring.taskmanager.controller;

import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.qcecuring.taskmanager.dto.ApiResponse;
import com.example.qcecuring.taskmanager.dto.PageResponse;
import com.example.qcecuring.taskmanager.dto.TaskRequestDto;
import com.example.qcecuring.taskmanager.dto.TaskResponseDto;
import com.example.qcecuring.taskmanager.enums.TaskPriority;
import com.example.qcecuring.taskmanager.enums.TaskStatus;
import com.example.qcecuring.taskmanager.service.TaskService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
//tasks api endpoint
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TaskController {
    
    private final TaskService taskService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<TaskResponseDto>>> getAllTasks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) TaskPriority priority) {
        
        PageResponse<TaskResponseDto> tasks = taskService.getAllTasks(page, size, search, status, priority);
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved successfully", tasks));
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<TaskResponseDto>> createTask(@Valid @RequestBody TaskRequestDto requestDto) {
        TaskResponseDto task = taskService.createTask(requestDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Task created successfully", task));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskResponseDto>> updateTask(
            @PathVariable UUID id,
            @Valid @RequestBody TaskRequestDto requestDto) {
        
        TaskResponseDto task = taskService.updateTask(id, requestDto);
        return ResponseEntity.ok(ApiResponse.success("Task updated successfully", task));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTask(@PathVariable UUID id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok(ApiResponse.success("Task deleted successfully", null));
    }
}