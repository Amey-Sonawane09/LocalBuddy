package com.app.servicefinder.repository;

import com.app.servicefinder.entity.Admin;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;


public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByUserEmail(String email);
}
