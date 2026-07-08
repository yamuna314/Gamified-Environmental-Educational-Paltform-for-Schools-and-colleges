package com.ecoquest.controller;

import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.dto.response.LeaderboardEntry;
import com.ecoquest.service.LeaderboardService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@RequiredArgsConstructor
@Tag(name = "Leaderboard", description = "Global and class-wise student rankings")
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    @GetMapping("/global")
    public ResponseEntity<ApiResponse<List<LeaderboardEntry>>> global(@RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(ApiResponse.success("Global leaderboard fetched", leaderboardService.getGlobalLeaderboard(limit)));
    }

    @GetMapping("/class")
    public ResponseEntity<ApiResponse<List<LeaderboardEntry>>> classLeaderboard(@RequestParam(defaultValue = "50") int limit) {
        Long teacherId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success("Class leaderboard fetched", leaderboardService.getClassLeaderboard(teacherId, limit)));
    }
}
