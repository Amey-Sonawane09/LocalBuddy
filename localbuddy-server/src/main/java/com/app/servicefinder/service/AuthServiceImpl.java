package com.app.servicefinder.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.app.servicefinder.dto.LoginRequestDTO;
import com.app.servicefinder.dto.RegisterRequestDTO;
import com.app.servicefinder.entity.Admin;
import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.entity.Services;
import com.app.servicefinder.entity.User;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.repository.AdminRepository;
import com.app.servicefinder.repository.CustomerRepository;
import com.app.servicefinder.repository.ServiceProviderRepository;
import com.app.servicefinder.repository.ServiceRepository;
import com.app.servicefinder.repository.UserRepository;
import com.app.servicefinder.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final ServiceRepository serviceRepository;
    private final EmailService emailService;
    private final CustomerRepository customerRepository;
    private final ServiceProviderRepository providerRepository;
    private final AdminRepository adminRepository;

    @Override
    public String register(RegisterRequestDTO request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ApiException("Email already exists.");
        }

        if ("SERVICE_PROVIDER".equalsIgnoreCase(request.getRole())) {
            if (request.getServiceType() == null || request.getServiceType().isBlank()) {
                throw new ApiException("Service type is required for service provider registration.");
            }
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(User.Role.valueOf(request.getRole().toUpperCase()))
                .createdAt(LocalDateTime.now())
                .build();

        User saved = userRepository.save(user);

        switch (user.getRole()) {
            case CUSTOMER -> {
                Customer customer = new Customer();
                customer.setUser(saved);
                customerRepository.save(customer);
                try {
                    emailService.sendEmail(
                            saved.getEmail(),
                            "Welcome to LocalBuddy!",
                            "Hi " + saved.getName() + "\r\n🎉 Welcome to LocalBuddy! Your account has been registered successfully.\r\n" + //
                                                                "\r\n" + //
                                                                "You can now explore and request services from trusted providers in your area.\r\n" + //
                                                                "\r\n" + //
                                                                "Thank you for joining us!"
                    );
                } catch (Exception e) {
                    // Log and continue
                    e.printStackTrace();
                }
            }
            case SERVICE_PROVIDER -> {
                if (request.getServiceType() == null || request.getServiceType().isBlank()) {
                    throw new ApiException("Service type is required for service provider registration.");
                }
                Services service = serviceRepository.findByName(request.getServiceType())
                        .orElseGet(() -> {
                            Services newService = Services.builder()
                                    .name(request.getServiceType())
                                    .build();
                            return serviceRepository.save(newService);
                        });

                ServiceProvider provider = ServiceProvider.builder()
                        .user(saved)
                        .serviceType(service.getName())
                        .serviceableLocation(request.getServiceableLocation())
                        .serviceAmount(request.getServiceAmount())
                        .isVerified(false)
                        .isReported(false)
                        .reportCount(0)
                        .build();
                providerRepository.save(provider);
                try {
                    emailService.sendEmail(
                            saved.getEmail(),
                            "Welcome to LocalBuddy!",
                            "Hi " + saved.getName() + "\n🎉 Welcome to LocalBuddy! Your account has been registered successfully.\r\n" + //
                                                                "\r\n" + //
                                                                "Please note: Your profile is under review. Once verified by our admin team, you’ll be able to receive service requests from customers.\r\n" + //
                                                                "\r\n" + //
                                                                "Thank you for partnering with us!"
                    );
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
            case ADMIN -> {
                Admin admin = new Admin();
                admin.setUser(saved);
                adminRepository.save(admin);
            }
        }

        return jwtUtil.generateToken(saved);
    }

    @Override
    public String login(LoginRequestDTO request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password.");
        }

        return jwtUtil.generateToken(user);
    }
}
