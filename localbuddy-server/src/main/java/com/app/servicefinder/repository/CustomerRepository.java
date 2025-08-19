package com.app.servicefinder.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.servicefinder.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByUserEmail(String email);
}
