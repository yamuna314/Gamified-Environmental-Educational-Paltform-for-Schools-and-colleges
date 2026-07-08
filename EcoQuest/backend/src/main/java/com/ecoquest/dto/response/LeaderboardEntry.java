package com.ecoquest.dto.response;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LeaderboardEntry {
    private Integer rank;
    private Long userId;
    private String fullName;
    private String institutionName;
    private Integer totalPoints;
    private Integer level;
    private String avatarUrl;
}
