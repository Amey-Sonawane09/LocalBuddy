package com.app.servicefinder.dto;

import com.app.servicefinder.entity.ServiceProvider;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceProviderDTO {

    private Long id;
    private String name;
    private String email;
    private String serviceType;
    private String serviceableLocation;
    private Boolean isVerified;
    private Boolean isReported;
    private int reportCount;
    private Long serviceAmount;

    public static ServiceProviderDTO fromEntity(ServiceProvider provider) {
        return ServiceProviderDTO.builder()
                .id(provider.getId())
                .name(provider.getUser().getName())
                .email(provider.getUser().getEmail())
                .serviceType(provider.getServiceType())
                .serviceableLocation(provider.getServiceableLocation())
                .isVerified(provider.getIsVerified())
                .isReported(provider.getIsReported())
                .reportCount(provider.getReportCount())
                .serviceAmount(provider.getServiceAmount())
                .build();
    }
}
