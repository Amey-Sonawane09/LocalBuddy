package com.app.servicefinder.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;

import com.app.servicefinder.dto.AdminProfileDTO;
import com.app.servicefinder.dto.CustomerDTO;
import com.app.servicefinder.dto.ServiceProviderDTO;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.service.CustomerService;
import com.app.servicefinder.service.EmailService;
import com.app.servicefinder.service.ServiceProviderService;
import com.app.servicefinder.entity.Admin;
import com.app.servicefinder.repository.UserRepository;
import com.app.servicefinder.entity.User;
import com.app.servicefinder.service.AdminService;


import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ServiceProviderService providerService;
    private final CustomerService customerService;
    private final EmailService emailService;
    private final UserRepository userRepository;
    private final AdminService adminService;

    @GetMapping("/reported")    //Working
    public List<ServiceProviderDTO> getReportedProviders() {
        return providerService.getReportedProviders().stream()
                .map(ServiceProviderDTO::fromEntity)
                .toList();
    }

    @GetMapping("/providers")   //Working
    public List<ServiceProviderDTO> getAllProviders() {
        return providerService.getAllProviders().stream()
                .map(ServiceProviderDTO::fromEntity)
                .toList();
    }

    @PutMapping("/providers/{id}/verify")
    public ServiceProviderDTO verifyProvider(@PathVariable Long id) {
        ServiceProvider provider = providerService.getById(id);
        if (provider.getIsVerified()) {
            throw new ApiException("Provider is already verified.");
        }
        ServiceProvider verifiedProvider = providerService.verifyProvider(id);
        // Send verification email
        emailService.sendEmail(
                verifiedProvider.getUser().getEmail(),
                "Account Verified",
                "Hi " + verifiedProvider.getUser().getName() + ", your account has been verified! You can now receive service requests."
        );
        return ServiceProviderDTO.fromEntity(verifiedProvider);
    }

    @GetMapping("/customers")   //Working
    public List<CustomerDTO> getAllCustomers() {
        return customerService.getAllCustomers().stream()
                .map(c -> CustomerDTO.builder()
                .id(c.getId())
                .name(c.getUser().getName())
                .email(c.getUser().getEmail())
                .role(c.getUser().getRole().name())
                .createdAt(c.getUser().getCreatedAt())
                .build())
                .toList();
    }

    @DeleteMapping("/providers/{id}")   //Working
    public ResponseEntity<?> deleteReportedProvider(@PathVariable Long id) {
        ServiceProvider provider = providerService.getById(id);
        if (!provider.getIsReported()) {
            throw new ApiException("Cannot delete: Provider is not reported.");
        }
        providerService.deleteProviderById(id);
        return ResponseEntity.ok(Map.of("msg", "Reported Service Provider Deleted from the system"));
    }

    @GetMapping("/profile")
    public AdminProfileDTO getAdminProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Admin admin = adminService.getByEmail(email);
        User user = admin.getUser();
        AdminProfileDTO dto = new AdminProfileDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().name());
        dto.setCreatedAt(user.getCreatedAt().toString());
        return dto;
    }

    @PutMapping("/profile")
    public AdminProfileDTO updateAdminProfile(@RequestBody AdminProfileDTO updateDto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Admin admin = adminService.getByEmail(email);
        User user = admin.getUser();
        boolean emailChanged = !user.getEmail().equals(updateDto.getEmail());

        user.setName(updateDto.getName());
        user.setEmail(updateDto.getEmail());
        userRepository.save(user);

        // Send notification to updated email
        emailService.sendEmail(
                user.getEmail(),
                "Profile Updated",
                "Hi " + user.getName() + ",\n\nYour profile details have been updated successfully."
        );
        return updateDto;
    }
}
