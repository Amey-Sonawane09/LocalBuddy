package com.app.servicefinder.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Customer customer;

    @ManyToOne
    private ServiceProvider provider;

    private String serviceType;

    @Column(columnDefinition = "TEXT")
    private String customerAddress;

    private LocalDateTime requestDate;

    private LocalDateTime responseDate;

    @Enumerated(EnumType.STRING)
    private Status status;

    @Column(columnDefinition = "TEXT")
    private String rejectionReason;

    public enum Status {
        PENDING, ACCEPTED, REJECTED, CANCELLED
    }
}
