package com.ecoquest.repository;

import com.ecoquest.entity.UserReward;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserRewardRepository extends JpaRepository<UserReward, Long> {
    List<UserReward> findByUserId(Long userId);
}
