package com.app.servicefinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceProvider {

    @Id
    private Long id;

    @OneToOne
    @MapsId
    private User user;

    private String serviceType;

    private String serviceableLocation;

    private Boolean isVerified;

    private Boolean isReported;

    private int reportCount;

    @Column(nullable = false)
    private Long serviceAmount;
}
