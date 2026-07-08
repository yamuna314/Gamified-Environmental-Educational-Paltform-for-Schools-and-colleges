package com.ecoquest.controller;

import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.entity.Reward;
import com.ecoquest.entity.UserReward;
import com.ecoquest.service.RewardService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Rewards", description = "Points-based reward catalog and redemption")
public class RewardController {

    private final RewardService rewardService;

    @GetMapping("/rewards")
    public ResponseEntity<ApiResponse<List<Reward>>> availableRewards() {
        return ResponseEntity.ok(ApiResponse.success("Rewards fetched", rewardService.getAvailableRewards()));
    }

    @PostMapping("/student/rewards/{id}/redeem")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<UserReward>> redeem(@PathVariable Long id) {
        UserReward redeemed = rewardService.redeemReward(SecurityUtils.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Reward redeemed", redeemed));
    }

    @GetMapping("/student/rewards/my-redemptions")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<List<UserReward>>> myRedemptions() {
        return ResponseEntity.ok(ApiResponse.success("Redemptions fetched", rewardService.getUserRewards(SecurityUtils.getCurrentUserId())));
    }

    @PostMapping("/admin/rewards")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Reward>> createReward(@RequestBody Reward reward) {
        return ResponseEntity.ok(ApiResponse.success("Reward created", rewardService.createReward(reward)));
    }

    @PutMapping("/admin/rewards/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Reward>> updateReward(@PathVariable Long id, @RequestBody Reward reward) {
        return ResponseEntity.ok(ApiResponse.success("Reward updated", rewardService.updateReward(id, reward)));
    }

    @DeleteMapping("/admin/rewards/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteReward(@PathVariable Long id) {
        rewardService.deleteReward(id);
        return ResponseEntity.ok(ApiResponse.success("Reward deleted", null));
    }
}
