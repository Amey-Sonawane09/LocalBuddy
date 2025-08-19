package com.app.servicefinder.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class CustomerProfileDTO extends UserProfileDTO {
    // Add customer-specific fields if needed
}