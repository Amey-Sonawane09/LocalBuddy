package com.app.servicefinder.service;

import org.springframework.stereotype.Service;

import com.app.servicefinder.entity.Admin;
import com.app.servicefinder.repository.AdminRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final AdminRepository adminRepository;

    @Override
    public Admin getById(Long id) {
        return adminRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
    }

    @Override
    public Admin getByEmail(String email) {
        return adminRepository.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found with email: " + email));
    }
}
