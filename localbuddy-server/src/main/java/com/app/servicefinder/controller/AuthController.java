package com.app.servicefinder.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.servicefinder.dto.JwtResponseDTO;
import com.app.servicefinder.dto.LoginRequestDTO;
import com.app.servicefinder.dto.RegisterRequestDTO;
import com.app.servicefinder.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // 1. Register a new user -> Working Perfectly
    @PostMapping("/register")   
    public JwtResponseDTO register(@Valid @RequestBody RegisterRequestDTO request) {
        String token = authService.register(request);
        return new JwtResponseDTO(token);
    }

    // 2. Login a user -> Working Perfectly
    @PostMapping("/login")
    public JwtResponseDTO login(@Valid @RequestBody LoginRequestDTO request) {
        String token = authService.login(request);
        return new JwtResponseDTO(token);
    }
}
