package com.ecoquest.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "badges")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Badge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 500)
    private String description;

    @Column(length = 255)
    private String iconUrl;

    @Column(nullable = false)
    private Integer pointsRequired;

    @Column(length = 20)
    private String tier; // BRONZE, SILVER, GOLD, PLATINUM
}
