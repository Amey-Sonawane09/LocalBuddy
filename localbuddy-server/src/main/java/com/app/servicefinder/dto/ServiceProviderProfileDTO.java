package com.app.servicefinder.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class ServiceProviderProfileDTO extends UserProfileDTO {
    private String serviceType;
    private String serviceableLocation;
    private Long serviceAmount;
    private Boolean isVerified;
    private Boolean isReported;
    private Integer reportCount;
}