package com.app.servicefinder.service;

import java.util.List;

import com.app.servicefinder.entity.ServiceProvider;

public interface ServiceProviderService {
    ServiceProvider getById(Long id);
    List<ServiceProvider> getReportedProviders();
    List<ServiceProvider> getProvidersByServiceType(String serviceType);
    List<ServiceProvider> getAllProviders();
    ServiceProvider verifyProvider(Long id);
    List<ServiceProvider> getVerifiedProvidersByServiceType(String serviceType);
    boolean isProviderVerified(Long providerId);
    void setReported(Long providerId, boolean isReported);
    ServiceProvider getByEmail(String email);
    void deleteProviderById(Long id);    
}
