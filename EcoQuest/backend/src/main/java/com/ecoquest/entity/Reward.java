package com.ecoquest.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "rewards")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Reward {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private Integer pointsCost;

    @Column(length = 255)
    private String imageUrl;

    @Column(nullable = false)
    private Integer stockAvailable = 100;

    @Column(nullable = false)
    private Boolean isActive = true;
}
