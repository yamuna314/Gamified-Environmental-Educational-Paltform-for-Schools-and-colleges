package com.ecoquest.service.impl;

import com.ecoquest.entity.Reward;
import com.ecoquest.entity.User;
import com.ecoquest.entity.UserReward;
import com.ecoquest.exception.BadRequestException;
import com.ecoquest.exception.ResourceNotFoundException;
import com.ecoquest.repository.RewardRepository;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.repository.UserRewardRepository;
import com.ecoquest.service.NotificationService;
import com.ecoquest.service.RewardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RewardServiceImpl implements RewardService {

    private final RewardRepository rewardRepository;
    private final UserRewardRepository userRewardRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Override
    public List<Reward> getAvailableRewards() {
        return rewardRepository.findByIsActiveTrue();
    }

    @Override
    public Reward createReward(Reward reward) {
        return rewardRepository.save(reward);
    }

    @Override
    public Reward updateReward(Long id, Reward reward) {
        Reward existing = rewardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reward not found"));
        existing.setTitle(reward.getTitle());
        existing.setDescription(reward.getDescription());
        existing.setPointsCost(reward.getPointsCost());
        existing.setImageUrl(reward.getImageUrl());
        existing.setStockAvailable(reward.getStockAvailable());
        existing.setIsActive(reward.getIsActive());
        return rewardRepository.save(existing);
    }

    @Override
    public void deleteReward(Long id) {
        Reward reward = rewardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reward not found"));
        rewardRepository.delete(reward);
    }

    @Override
    public UserReward redeemReward(Long userId, Long rewardId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Reward reward = rewardRepository.findById(rewardId)
                .orElseThrow(() -> new ResourceNotFoundException("Reward not found"));

        if (!reward.getIsActive() || reward.getStockAvailable() <= 0) {
            throw new BadRequestException("Reward is not available for redemption");
        }
        if (user.getTotalPoints() < reward.getPointsCost()) {
            throw new BadRequestException("Insufficient points to redeem this reward");
        }

        user.setTotalPoints(user.getTotalPoints() - reward.getPointsCost());
        userRepository.save(user);

        reward.setStockAvailable(reward.getStockAvailable() - 1);
        rewardRepository.save(reward);

        UserReward userReward = UserReward.builder()
                .user(user)
                .reward(reward)
                .redemptionStatus("PENDING")
                .build();
        userRewardRepository.save(userReward);

        notificationService.createNotification(
                userId,
                "Reward Redeemed",
                "You redeemed '" + reward.getTitle() + "' for " + reward.getPointsCost() + " points.",
                "REWARD"
        );

        return userReward;
    }

    @Override
    public List<UserReward> getUserRewards(Long userId) {
        return userRewardRepository.findByUserId(userId);
    }
}
