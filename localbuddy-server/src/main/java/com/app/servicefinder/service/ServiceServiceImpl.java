package com.app.servicefinder.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.app.servicefinder.dto.ServiceDTO;
import com.app.servicefinder.repository.ServiceRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ServiceServiceImpl implements ServiceService {

    private final ServiceRepository serviceRepository;

    @Override
    public List<ServiceDTO> getAllServices() {
        return serviceRepository.findAll()
                .stream()
                .map(s -> ServiceDTO.builder()
                        .id(s.getId())
                        .name(s.getName())
                        .build())
                .toList();
    }
}