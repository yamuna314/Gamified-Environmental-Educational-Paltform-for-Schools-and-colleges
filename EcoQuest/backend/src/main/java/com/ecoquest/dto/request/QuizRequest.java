package com.ecoquest.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class QuizRequest {

    @NotBlank
    private String title;
    private String description;
    private String category;
    private String difficulty;
    private Integer timeLimitMinutes;
    private Boolean isPublished;

    @NotEmpty(message = "Quiz must have at least one question")
    @Valid
    private List<QuestionRequest> questions;
}
