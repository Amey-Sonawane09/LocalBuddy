package com.app.servicefinder.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.servicefinder.entity.ServiceProvider;

public interface ServiceProviderRepository extends JpaRepository<ServiceProvider, Long> {
    List<ServiceProvider> findByIsReportedTrue();
    List<ServiceProvider> findByServiceTypeIgnoreCase(String serviceType);
    List<ServiceProvider> findByServiceTypeIgnoreCaseAndIsVerifiedTrue(String serviceType);
}
