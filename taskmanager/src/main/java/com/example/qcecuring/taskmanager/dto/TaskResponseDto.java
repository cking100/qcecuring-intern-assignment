package com.example.qcecuring.taskmanager.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.example.qcecuring.taskmanager.enums.TaskPriority;
import com.example.qcecuring.taskmanager.enums.TaskStatus;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponseDto {
    private UUID id;
    private String title;
    private String description;
    private TaskStatus status;
    private TaskPriority priority;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}