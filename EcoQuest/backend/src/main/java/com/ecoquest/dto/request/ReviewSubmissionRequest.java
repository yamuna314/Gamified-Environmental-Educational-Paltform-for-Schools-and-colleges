package com.ecoquest.dto.request;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ReviewSubmissionRequest {
    private String status; // APPROVED, REJECTED
    private String reviewerComment;
}
