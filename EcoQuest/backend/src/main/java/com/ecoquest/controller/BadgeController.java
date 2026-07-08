package com.ecoquest.controller;

import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.entity.UserBadge;
import com.ecoquest.service.BadgeService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/badges")
@RequiredArgsConstructor
@Tag(name = "Achievement Badges", description = "Badges earned by students based on total points")
public class BadgeController {

    private final BadgeService badgeService;

    @GetMapping("/my-badges")
    public ResponseEntity<ApiResponse<List<UserBadge>>> myBadges() {
        List<UserBadge> badges = badgeService.getUserBadges(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Badges fetched", badges));
    }
}
