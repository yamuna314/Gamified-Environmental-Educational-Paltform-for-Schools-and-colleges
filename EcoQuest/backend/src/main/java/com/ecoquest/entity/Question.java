package com.ecoquest.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "questions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id", nullable = false)
    @JsonIgnore
    private Quiz quiz;

    @Column(nullable = false, length = 500)
    private String questionText;

    @Column(nullable = false, length = 255)
    private String optionA;
    @Column(nullable = false, length = 255)
    private String optionB;
    @Column(nullable = false, length = 255)
    private String optionC;
    @Column(nullable = false, length = 255)
    private String optionD;

    @Column(nullable = false, length = 1)
    private String correctOption; // A, B, C, D

    @Column(nullable = false)
    private Integer points = 10;
}
