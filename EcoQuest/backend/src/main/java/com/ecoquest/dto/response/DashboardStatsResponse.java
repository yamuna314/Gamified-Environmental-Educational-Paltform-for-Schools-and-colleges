package com.ecoquest.dto.response;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardStatsResponse {
    private long totalUsers;
    private long totalStudents;
    private long totalTeachers;
    private long totalQuizzes;
    private long totalChallenges;
    private long pendingSubmissions;
    private long totalBadgesAwarded;
}
