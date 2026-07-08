package com.ecoquest.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ChallengeRequest {
    @NotBlank
    private String title;
    private String description;
    private String category;
    private Integer pointsReward;
    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean isActive;
}
