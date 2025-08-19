package com.app.servicefinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Customer {

    @Id
    private Long id;

    @OneToOne
    @MapsId
    private User user;
}
