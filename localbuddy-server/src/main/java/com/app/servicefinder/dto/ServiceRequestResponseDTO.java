package com.app.servicefinder.dto;

import java.time.LocalDateTime;

import com.app.servicefinder.entity.ServiceRequest;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceRequestResponseDTO {
    private Long id;
    private Long customerId;
    private Long providerId;
    private String serviceType;
    private String customerAddress;
    private LocalDateTime requestDate;
    private LocalDateTime responseDate;
    private String status;
    private String rejectionReason;

    public static ServiceRequestResponseDTO fromEntity(ServiceRequest saved) {
    return ServiceRequestResponseDTO.builder()
            .id(saved.getId())
            .customerId(saved.getCustomer().getId())
            .providerId(saved.getProvider().getId())
            .serviceType(saved.getServiceType())
            .customerAddress(saved.getCustomerAddress())
            .requestDate(saved.getRequestDate())
            .responseDate(saved.getResponseDate())
            .status(saved.getStatus().name())
            .rejectionReason(saved.getRejectionReason())
            .build();
}
}