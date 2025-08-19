package com.app.servicefinder.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.entity.ServiceRequest;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
    List<ServiceRequest> findByCustomer(Customer customer);
    List<ServiceRequest> findByProvider(ServiceProvider provider);
    List<ServiceRequest> findByCustomerId(Long customerId);
    List<ServiceRequest> findByProviderId(Long providerId);
}
