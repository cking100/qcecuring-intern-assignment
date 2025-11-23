package com.example.qcecuring.taskmanager.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.qcecuring.taskmanager.dto.ApiResponse;
import com.example.qcecuring.taskmanager.dto.AuditLogResponseDto;
import com.example.qcecuring.taskmanager.dto.PageResponse;
import com.example.qcecuring.taskmanager.service.AuditLogService;

import lombok.RequiredArgsConstructor;
//api logs mapper
@RestController
@RequestMapping("/api/logs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuditLogController {
    
    private final AuditLogService auditLogService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<AuditLogResponseDto>>> getAllLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        PageResponse<AuditLogResponseDto> logs = auditLogService.getAllLogs(page, size);
        return ResponseEntity.ok(ApiResponse.success("Audit logs retrieved successfully", logs));
    }
}