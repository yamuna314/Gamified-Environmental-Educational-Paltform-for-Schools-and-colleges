package com.ecoquest;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * EcoQuest - Gamified Environmental Education Platform
 * Main Spring Boot Application Entry Point.
 *
 * Modules covered: Authentication, Student/Teacher/Admin Dashboards,
 * Quiz Engine, Eco Challenges, Leaderboard, Rewards, Badges, Notifications.
 */
@SpringBootApplication
@EnableScheduling
@EnableAsync
public class EcoQuestApplication {
    public static void main(String[] args) {
        SpringApplication.run(EcoQuestApplication.class, args);
    }
}
