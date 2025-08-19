package com.app.servicefinder.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.repository.CustomerRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;

    @Override
    public Customer getById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public Customer getByEmail(String email) {
        return customerRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Customer not found for email: " + email));
    }
}
