package com.ecoquest.service.impl;

import com.ecoquest.entity.Badge;
import com.ecoquest.entity.User;
import com.ecoquest.entity.UserBadge;
import com.ecoquest.repository.BadgeRepository;
import com.ecoquest.repository.UserBadgeRepository;
import com.ecoquest.service.BadgeService;
import com.ecoquest.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BadgeServiceImpl implements BadgeService {

    private final BadgeRepository badgeRepository;
    private final UserBadgeRepository userBadgeRepository;
    private final NotificationService notificationService;

    @Override
    public int evaluateAndAwardBadges(User user) {
        List<Badge> eligibleBadges = badgeRepository.findAllByOrderByPointsRequiredAsc();
        int awarded = 0;
        for (Badge badge : eligibleBadges) {
            boolean qualifies = user.getTotalPoints() >= badge.getPointsRequired();
            boolean alreadyHas = userBadgeRepository.existsByUserIdAndBadgeId(user.getId(), badge.getId());
            if (qualifies && !alreadyHas) {
                UserBadge userBadge = UserBadge.builder()
                        .user(user)
                        .badge(badge)
                        .build();
                userBadgeRepository.save(userBadge);
                notificationService.createNotification(
                        user.getId(),
                        "New Badge Earned!",
                        "Congratulations! You earned the '" + badge.getName() + "' badge.",
                        "BADGE"
                );
                awarded++;
            }
        }
        return awarded;
    }

    @Override
    public List<UserBadge> getUserBadges(Long userId) {
        return userBadgeRepository.findByUserId(userId);
    }
}
