package com.ecoquest.service;

import com.ecoquest.entity.Reward;
import com.ecoquest.entity.UserReward;
import java.util.List;

public interface RewardService {
    List<Reward> getAvailableRewards();
    Reward createReward(Reward reward);
    Reward updateReward(Long id, Reward reward);
    void deleteReward(Long id);
    UserReward redeemReward(Long userId, Long rewardId);
    List<UserReward> getUserRewards(Long userId);
}
