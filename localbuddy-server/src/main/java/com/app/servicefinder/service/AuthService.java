package com.app.servicefinder.service;

import com.app.servicefinder.dto.LoginRequestDTO;
import com.app.servicefinder.dto.RegisterRequestDTO;

public interface AuthService {
    String register(RegisterRequestDTO request);
    String login(LoginRequestDTO request);
}
