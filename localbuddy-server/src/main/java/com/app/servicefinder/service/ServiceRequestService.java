package com.app.servicefinder.service;

import java.util.List;

import com.app.servicefinder.dto.ServiceRequestDTO;
import com.app.servicefinder.dto.ServiceRequestResponseDTO;
import com.app.servicefinder.entity.ServiceRequest;

public interface ServiceRequestService {

    ServiceRequestResponseDTO createRequest(ServiceRequestDTO dto);

    List<ServiceRequest> getRequestsByCustomerId(Long customerId);
    
    ServiceRequestResponseDTO updateRequestStatus(Long requestId, Long providerId, String status, String rejectionReason);

    List<ServiceRequestResponseDTO> getRequestsByProviderId(Long providerId);
}
