package com.example.qcecuring.taskmanager.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.qcecuring.taskmanager.dto.AuditLogResponseDto;
import com.example.qcecuring.taskmanager.dto.PageResponse;
import com.example.qcecuring.taskmanager.entity.AuditLog;
import com.example.qcecuring.taskmanager.repository.AuditLogRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuditLogService {
    
    private final AuditLogRepository auditLogRepository;
    
    public PageResponse<AuditLogResponseDto> getAllLogs(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<AuditLog> logPage = auditLogRepository.findAllByOrderByTimestampDesc(pageable);
        
        List<AuditLogResponseDto> content = logPage.getContent()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
        
        return new PageResponse<>(
                content,
                logPage.getNumber(),
                logPage.getSize(),
                logPage.getTotalElements(),
                logPage.getTotalPages(),
                logPage.isLast()
        );
    }
    
    private AuditLogResponseDto mapToDto(AuditLog log) {
        return new AuditLogResponseDto(
                log.getId(),
                log.getTimestamp(),
                log.getAction(),
                log.getTaskId(),
                log.getUpdatedContent(),
                log.getUser(),
                log.getIpAddress()
        );
    }
}