package com.app.servicefinder.dto;

import lombok.*;
import jakarta.validation.constraints.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequestDTO {
    @Email
    private String email;

    @NotBlank
    private String password;
}
