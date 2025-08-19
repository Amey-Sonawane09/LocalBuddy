package com.app.servicefinder.service;

import com.app.servicefinder.entity.Admin;

public interface AdminService {
    Admin getById(Long id);
    Admin getByEmail(String email);
}
