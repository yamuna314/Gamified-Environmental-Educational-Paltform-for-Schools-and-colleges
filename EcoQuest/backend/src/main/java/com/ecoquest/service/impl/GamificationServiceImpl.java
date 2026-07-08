package com.ecoquest.service.impl;

import com.ecoquest.entity.User;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.service.BadgeService;
import com.ecoquest.service.GamificationService;
import com.ecoquest.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class GamificationServiceImpl implements GamificationService {

    private final UserRepository userRepository;
    private final BadgeService badgeService;
    private final NotificationService notificationService;

    // Simple leveling curve: every 200 points = 1 level
    private static final int POINTS_PER_LEVEL = 200;

    @Override
    public int awardPoints(User user, int points, String reason) {
        int newTotal = user.getTotalPoints() + points;
        user.setTotalPoints(newTotal);
        int newLevel = (newTotal / POINTS_PER_LEVEL) + 1;
        boolean leveledUp = newLevel > user.getLevel();
        user.setLevel(newLevel);
        userRepository.save(user);

        notificationService.createNotification(
                user.getId(),
                "Points Earned",
                "You earned " + points + " points for: " + reason + ". Total: " + newTotal,
                "SYSTEM"
        );

        if (leveledUp) {
            notificationService.createNotification(
                    user.getId(),
                    "Level Up!",
                    "Congratulations, you reached Level " + newLevel + "!",
                    "SYSTEM"
            );
        }

        badgeService.evaluateAndAwardBadges(user);
        return newTotal;
    }
}
