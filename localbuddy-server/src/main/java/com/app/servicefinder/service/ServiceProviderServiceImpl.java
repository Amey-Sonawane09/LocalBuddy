package com.app.servicefinder.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.repository.ReportRepository;
import com.app.servicefinder.repository.ServiceProviderRepository;
import com.app.servicefinder.repository.ServiceRequestRepository;
import com.app.servicefinder.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServiceProviderServiceImpl implements ServiceProviderService {

    private final ServiceProviderRepository providerRepository;
    private final ReportRepository reportRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final UserRepository userRepository;

    @Override
    public ServiceProvider getById(Long id) {
        return providerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Provider not found"));
    }

    @Override
    public List<ServiceProvider> getReportedProviders() {
        return providerRepository.findByIsReportedTrue();
    }

    @Override
    public List<ServiceProvider> getProvidersByServiceType(String serviceType) {
        return providerRepository.findByServiceTypeIgnoreCase(serviceType.trim());
    }

    // New: Get all providers
    @Override
    public List<ServiceProvider> getAllProviders() {
        return providerRepository.findAll();
    }

    // New: Verify provider
    @Override
    public ServiceProvider verifyProvider(Long id) {
        ServiceProvider provider = getById(id);
        provider.setIsVerified(true);
        return providerRepository.save(provider);
    }

    // New: Get only verified providers by service type
    @Override
    public List<ServiceProvider> getVerifiedProvidersByServiceType(String serviceType) {
        return providerRepository.findByServiceTypeIgnoreCaseAndIsVerifiedTrue(serviceType.trim());
    }

    @Override
    public boolean isProviderVerified(Long providerId) {
        return providerRepository.findById(providerId)
                .map(ServiceProvider::getIsVerified)
                .orElse(false);
    }

    @Override
    public void setReported(Long providerId, boolean isReported) {
        ServiceProvider provider = getById(providerId);
        provider.setIsReported(isReported);
        providerRepository.save(provider);
    }

    @Override
    public ServiceProvider getByEmail(String email) {
        return providerRepository.findAll().stream()
                .filter(p -> p.getUser().getEmail().equalsIgnoreCase(email))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Provider not found for email: " + email));
    }

    @Override
    public void deleteProviderById(Long id) {
        ServiceProvider provider = providerRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Provider not found"));
        reportRepository.deleteAll(reportRepository.findByProvider(provider));
        serviceRequestRepository.deleteAll(serviceRequestRepository.findByProvider(provider));
        providerRepository.deleteById(id);
        if (provider.getUser() != null) {
            userRepository.deleteById(provider.getUser().getId());
        }
    }

    // @Override
    // public Long getCustomerIdByEmail(String email) {
    //     // If you have a CustomerRepository, use it instead for efficiency
    //     return customerRepository.findAll().stream()
    //             .filter(c -> c.getUser().getEmail().equalsIgnoreCase(email))
    //             .map(c -> c.getId())
    //             .findFirst()
    //             .orElseThrow(() -> new RuntimeException("Customer not found for email: " + email));
    // }
}
