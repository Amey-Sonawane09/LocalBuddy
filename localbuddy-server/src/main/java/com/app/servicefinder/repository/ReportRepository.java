package com.app.servicefinder.repository;

import com.app.servicefinder.entity.Report;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findByProvider(ServiceProvider provider);
    boolean existsByCustomerAndProvider(Customer customer, ServiceProvider provider);
}
