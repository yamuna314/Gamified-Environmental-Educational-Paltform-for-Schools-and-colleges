package com.ecoquest.dto.request;

import lombok.*;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class QuizSubmitRequest {
    // Map of questionId -> selected option (A/B/C/D)
    private Map<Long, String> answers;
}
