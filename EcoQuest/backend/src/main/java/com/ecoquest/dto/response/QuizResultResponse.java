package com.ecoquest.dto.response;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class QuizResultResponse {
    private Long attemptId;
    private Long quizId;
    private String quizTitle;
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Integer scorePoints;
    private Double percentage;
    private Integer totalPointsAfter;
    private Integer newBadgesEarned;
}
