package com.app.servicefinder.service;

import java.util.List;

import com.app.servicefinder.dto.ServiceDTO;

public interface ServiceService {
    List<ServiceDTO> getAllServices();
}