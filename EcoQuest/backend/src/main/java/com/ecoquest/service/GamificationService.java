package com.ecoquest.service;

import com.ecoquest.entity.User;

public interface GamificationService {
    /** Adds points to a user, recalculates level, awards badges, and sends a notification. Returns new total. */
    int awardPoints(User user, int points, String reason);
}
