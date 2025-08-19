package com.app.servicefinder.controller;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.servicefinder.dto.AcceptRequestDTO;
import com.app.servicefinder.dto.RejectRequestDTO;
import com.app.servicefinder.dto.ServiceProviderProfileDTO;
import com.app.servicefinder.dto.ServiceRequestResponseDTO;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.service.ServiceProviderService;
import com.app.servicefinder.service.ServiceRequestService;
import com.app.servicefinder.service.PaymentService;
import com.app.servicefinder.repository.UserRepository;
import com.app.servicefinder.entity.User;
import com.app.servicefinder.service.EmailService;
import com.app.servicefinder.repository.ServiceProviderRepository;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/provider")
@RequiredArgsConstructor
public class ProviderController {

    private final ServiceRequestService requestService;
    private final ServiceProviderService providerService;
    private final PaymentService paymentService;
    private final UserRepository userRepository;
    private final EmailService emailService;
    private final ServiceProviderRepository providerRepository;

    @GetMapping("/requests")    //Working
    public List<ServiceRequestResponseDTO> getProviderRequests() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        var provider = providerService.getByEmail(email);
        if (!provider.getIsVerified()) {
            throw new ApiException("Unauthorized: Provider not verified.");
        }
        return requestService.getRequestsByProviderId(provider.getId());
    }

    @PutMapping("/requests/accept")
    public ServiceRequestResponseDTO acceptRequest(@Valid @RequestBody AcceptRequestDTO acceptRequestDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        var provider = providerService.getByEmail(email);
        if (!provider.getIsVerified()) {
            throw new ApiException("Unauthorized: Provider not verified.");
        }
        ServiceRequestResponseDTO response = requestService.updateRequestStatus(
                acceptRequestDTO.getRequestId(),
                provider.getId(),
                "ACCEPTED",
                null
        );
        // After accepting, trigger payment creation for customer
        try {
            paymentService.createPaymentForServiceRequest(acceptRequestDTO.getRequestId());
        } catch (com.stripe.exception.StripeException e) {
            throw new ApiException("Payment processing failed: " + e.getMessage());
        }
        return response;
    }

    @PutMapping("/requests/reject")     //Working
    public ServiceRequestResponseDTO rejectRequest(@Valid @RequestBody RejectRequestDTO rejectRequestDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        var provider = providerService.getByEmail(email);
        if (!provider.getIsVerified()) {
            throw new ApiException("Unauthorized: Provider not verified.");
        }
        return requestService.updateRequestStatus(
                rejectRequestDTO.getRequestId(),
                provider.getId(),
                "REJECTED",
                rejectRequestDTO.getReason()
        );
    }

    @GetMapping("/profile")
    public ServiceProviderProfileDTO getProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        ServiceProvider provider = providerService.getByEmail(email);
        User user = provider.getUser();
        ServiceProviderProfileDTO dto = new ServiceProviderProfileDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().name());
        dto.setCreatedAt(user.getCreatedAt().toString());
        dto.setServiceType(provider.getServiceType());
        dto.setServiceableLocation(provider.getServiceableLocation());
        dto.setServiceAmount(provider.getServiceAmount());
        dto.setIsVerified(provider.getIsVerified());
        dto.setIsReported(provider.getIsReported());
        dto.setReportCount(provider.getReportCount());
        return dto;
    }

    @PutMapping("/profile")
    public ServiceProviderProfileDTO updateProfile(@RequestBody ServiceProviderProfileDTO updateDto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        ServiceProvider provider = providerService.getByEmail(email);
        User user = provider.getUser();
        boolean emailChanged = !user.getEmail().equals(updateDto.getEmail());

        user.setName(updateDto.getName());
        user.setEmail(updateDto.getEmail());
        userRepository.save(user);

        provider.setServiceType(updateDto.getServiceType());
        provider.setServiceableLocation(updateDto.getServiceableLocation());
        provider.setServiceAmount(updateDto.getServiceAmount());
        providerRepository.save(provider);

        // Send notification to updated email
        emailService.sendEmail(
                user.getEmail(),
                "Profile Updated",
                "Hi " + user.getName() + ",\n\nYour profile details have been updated successfully."
        );
        return updateDto;
    }
}
