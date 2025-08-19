package com.app.servicefinder.dto;

import lombok.*;
import com.app.servicefinder.entity.User.Role;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private Role role;
}
