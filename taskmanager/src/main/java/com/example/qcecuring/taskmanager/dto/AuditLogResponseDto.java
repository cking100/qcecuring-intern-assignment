package com.example.qcecuring.taskmanager.dto;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

import com.example.qcecuring.taskmanager.enums.AuditAction;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuditLogResponseDto {
    private UUID id;
    private LocalDateTime timestamp;
    private AuditAction action;
    private UUID taskId;
    private Map<String, Object> updatedContent;
    private String user;
    private String ipAddress;
}