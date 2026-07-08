package com.ecoquest.service;

import com.ecoquest.entity.User;
import com.ecoquest.entity.UserBadge;
import java.util.List;

public interface BadgeService {
    /** Checks the user's total points and awards any newly-qualified badges. Returns count of new badges. */
    int evaluateAndAwardBadges(User user);
    List<UserBadge> getUserBadges(Long userId);
}
