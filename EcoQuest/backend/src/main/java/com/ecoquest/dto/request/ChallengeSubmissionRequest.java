package com.ecoquest.dto.request;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ChallengeSubmissionRequest {
    private String submissionText;
    private String proofImageUrl;
}
