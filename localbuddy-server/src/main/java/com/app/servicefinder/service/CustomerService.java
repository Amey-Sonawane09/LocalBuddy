package com.app.servicefinder.service;
import java.util.List;

import com.app.servicefinder.entity.Customer;

public interface CustomerService {
    Customer getById(Long id);
    List<Customer> getAllCustomers();
    Customer getByEmail(String email);
}
