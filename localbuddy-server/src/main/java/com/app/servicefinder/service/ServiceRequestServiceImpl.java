package com.app.servicefinder.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.app.servicefinder.dto.ServiceRequestDTO;
import com.app.servicefinder.dto.ServiceRequestResponseDTO;
import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.entity.ServiceRequest;
import com.app.servicefinder.repository.CustomerRepository;
import com.app.servicefinder.repository.ServiceProviderRepository;
import com.app.servicefinder.repository.ServiceRequestRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServiceRequestServiceImpl implements ServiceRequestService {

    private final ServiceRequestRepository requestRepository;
    private final CustomerRepository customerRepository;
    private final ServiceProviderRepository providerRepository;

    @Override
    public ServiceRequestResponseDTO createRequest(ServiceRequestDTO dto) {
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        ServiceProvider provider = providerRepository.findById(dto.getProviderId())
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        ServiceRequest request = ServiceRequest.builder()
                .customer(customer)
                .provider(provider)
                .serviceType(dto.getServiceType())
                .customerAddress(dto.getCustomerAddress())
                .requestDate(LocalDateTime.now())
                .status(ServiceRequest.Status.PENDING)
                .build();
        ServiceRequest saved = requestRepository.save(request);
        return ServiceRequestResponseDTO.fromEntity(saved);
    }

    // private ServiceRequestResponseDTO buildResponseDTO(ServiceRequest request) {
    //     boolean isReported = reportService.hasCustomerReportedProvider(
    //         request.getCustomer().getId(), 
    //         request.getProvider().getId()
    //     );
        
    //     return ServiceRequestResponseDTO.builder()
    //             .id(request.getId())
    //             .customerId(request.getCustomer().getId())
    //             .providerId(request.getProvider().getId())
    //             .serviceType(request.getServiceType())
    //             .customerAddress(request.getCustomerAddress())
    //             .requestDate(request.getRequestDate())
    //             .responseDate(request.getResponseDate())
    //             .status(request.getStatus().name())
    //             .rejectionReason(request.getRejectionReason())
    //             .build();
    // }

    @Override
    public List<ServiceRequest> getRequestsByCustomerId(Long customerId) {
        return requestRepository.findByCustomerId(customerId);
    }
    
    @Override
    public List<ServiceRequestResponseDTO> getRequestsByProviderId(Long providerId) {
        return requestRepository.findByProviderId(providerId)
                .stream()
                .map(ServiceRequestResponseDTO::fromEntity)
                .toList();
    }

    @Override
    public ServiceRequestResponseDTO updateRequestStatus(Long requestId, Long providerId, String status, String rejectionReason) {
        ServiceRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        if (!request.getProvider().getId().equals(providerId)) {
            throw new RuntimeException("Unauthorized: Not your request.");
        }
        if ("ACCEPTED".equalsIgnoreCase(status)) {
            request.setStatus(ServiceRequest.Status.ACCEPTED);
            request.setRejectionReason(null);
        } else if ("REJECTED".equalsIgnoreCase(status)) {
            request.setStatus(ServiceRequest.Status.REJECTED);
            request.setRejectionReason(rejectionReason);
        } else {
            throw new RuntimeException("Invalid status");
        }
        ServiceRequest saved = requestRepository.save(request);
        return ServiceRequestResponseDTO.fromEntity(saved);
    }
}