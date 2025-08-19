package com.app.servicefinder.controller;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.app.servicefinder.dto.CustomerProfileDTO;
import com.app.servicefinder.dto.ReportDTO;
import com.app.servicefinder.dto.ServiceDTO;
import com.app.servicefinder.dto.ServiceProviderDTO;
import com.app.servicefinder.dto.ServiceRequestDTO;
import com.app.servicefinder.dto.ServiceRequestResponseDTO;
import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.Report;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.service.CustomerService;
import com.app.servicefinder.service.ReportService;
import com.app.servicefinder.service.ServiceProviderService;
import com.app.servicefinder.service.ServiceRequestService;
import com.app.servicefinder.service.ServiceService;
import com.app.servicefinder.service.EmailService;
import com.app.servicefinder.repository.UserRepository;
import com.app.servicefinder.entity.User;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/customer")
@RequiredArgsConstructor
public class CustomerController {

    private final ServiceRequestService requestService;
    private final ReportService reportService;
    private final ServiceProviderService providerService;
    private final ServiceService serviceService;
    private final CustomerService customerService;
    private final UserRepository userRepository;
    private final EmailService emailService;

    @GetMapping("/services")    //Working
    public List<ServiceDTO> getAllServices() {
        return serviceService.getAllServices();
    }

    @GetMapping("/providers")   //Working
    public List<ServiceProviderDTO> getVerifiedProviders(@RequestParam String serviceType) {
        return providerService.getVerifiedProvidersByServiceType(serviceType)
                .stream()
                .map(ServiceProviderDTO::fromEntity)
                .toList();
    }

    @PostMapping("/request")
    public ServiceRequestResponseDTO requestService(@Valid @RequestBody ServiceRequestDTO requestDto) {
        ServiceProvider provider = providerService.getById(requestDto.getProviderId());
        if (!provider.getIsVerified() || provider.getIsReported()) {
            throw new ApiException("Cannot request an unverified or reported provider.");
        }
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Customer customer = customerService.getByEmail(email);
        requestDto.setCustomerId(customer.getId());
        requestDto.setServiceType(provider.getServiceType()); // Set serviceType from provider
        return requestService.createRequest(requestDto);
    }

    @PutMapping("/report")  //Working
    public ReportDTO reportProvider(@Valid @RequestBody ReportDTO dto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Customer customer = customerService.getByEmail(email);
        dto.setCustomerId(customer.getId()); // Always set from JWT
        ServiceProvider provider = providerService.getById(dto.getProviderId());
        if (!provider.getIsVerified()) {
            throw new ApiException("Cannot report an unverified provider.");
        }
        providerService.setReported(dto.getProviderId(), true);
        Report report = reportService.fileReport(dto);
        return ReportDTO.builder()
                .customerId(report.getCustomer().getId())
                .providerId(report.getProvider().getId())
                .reportReason(report.getReportReason())
                .build();
    }

    @GetMapping("/requests")
    public List<ServiceRequestResponseDTO> getRequests() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Customer customer = customerService.getByEmail(email);
        return requestService.getRequestsByCustomerId(customer.getId())
                .stream()
                .map(ServiceRequestResponseDTO::fromEntity)
                .toList();
    }

    @GetMapping("/profile")
    public CustomerProfileDTO getProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Customer customer = customerService.getByEmail(email);
        User user = customer.getUser();
        CustomerProfileDTO dto = new CustomerProfileDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().name());
        dto.setCreatedAt(user.getCreatedAt().toString());
        return dto;
    }

    @PutMapping("/profile")
    public CustomerProfileDTO updateProfile(@RequestBody CustomerProfileDTO updateDto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Customer customer = customerService.getByEmail(email);
        User user = customer.getUser();
        boolean emailChanged = !user.getEmail().equals(updateDto.getEmail());

        user.setName(updateDto.getName());
        user.setEmail(updateDto.getEmail());
        userRepository.save(user);
        emailService.sendEmail(
                user.getEmail(),
                "Profile Updated",
                "Hi " + user.getName() + ",\n\nYour profile details have been updated successfully."
        );
        return updateDto;
    }
}
