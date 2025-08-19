package com.app.servicefinder.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.servicefinder.entity.Services;

public interface ServiceRepository extends JpaRepository<Services, Long> {
    Optional<Services> findByName(String name);
}