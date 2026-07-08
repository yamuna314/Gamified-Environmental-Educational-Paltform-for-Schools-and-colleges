package com.ecoquest.service;

import com.ecoquest.dto.response.LeaderboardEntry;
import java.util.List;

public interface LeaderboardService {
    List<LeaderboardEntry> getGlobalLeaderboard(int limit);
    List<LeaderboardEntry> getClassLeaderboard(Long teacherId, int limit);
}
