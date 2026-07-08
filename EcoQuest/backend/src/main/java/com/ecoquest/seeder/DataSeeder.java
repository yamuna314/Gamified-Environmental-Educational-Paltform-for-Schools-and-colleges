package com.ecoquest.seeder;

import com.ecoquest.entity.*;
import com.ecoquest.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Seeds the database with a default admin account, sample badges, and demo
 * quizzes/challenges/rewards so the platform is ready to demo immediately
 * after first run (useful for SIH evaluation & local dev).
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BadgeRepository badgeRepository;
    private final RewardRepository rewardRepository;
    private final QuizRepository quizRepository;
    private final EcoChallengeRepository challengeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdmin();
        seedBadges();
        seedRewards();
        seedDemoQuiz();
        seedDemoChallenge();
    }

    private void seedAdmin() {
        if (userRepository.existsByEmail("admin@ecoquest.com")) return;
        User admin = User.builder()
                .fullName("EcoQuest Admin")
                .email("admin@ecoquest.com")
                .password(passwordEncoder.encode("Admin@123"))
                .role(Role.ADMIN)
                .institutionName("EcoQuest HQ")
                .isActive(true)
                .totalPoints(0)
                .level(1)
                .build();
        userRepository.save(admin);
    }

    private void seedBadges() {
        if (badgeRepository.count() > 0) return;
        badgeRepository.save(Badge.builder().name("Eco Starter").description("Earned your first 100 points")
                .tier("BRONZE").pointsRequired(100).iconUrl("/badges/bronze.png").build());
        badgeRepository.save(Badge.builder().name("Green Warrior").description("Earned 500 points")
                .tier("SILVER").pointsRequired(500).iconUrl("/badges/silver.png").build());
        badgeRepository.save(Badge.builder().name("Eco Champion").description("Earned 1000 points")
                .tier("GOLD").pointsRequired(1000).iconUrl("/badges/gold.png").build());
        badgeRepository.save(Badge.builder().name("Planet Guardian").description("Earned 2500 points")
                .tier("PLATINUM").pointsRequired(2500).iconUrl("/badges/platinum.png").build());
    }

    private void seedRewards() {
        if (rewardRepository.count() > 0) return;
        rewardRepository.save(Reward.builder().title("Eco-Friendly Water Bottle").description("Reusable steel bottle")
                .pointsCost(200).stockAvailable(50).isActive(true).imageUrl("/rewards/bottle.png").build());
        rewardRepository.save(Reward.builder().title("Plantable Seed Pencil Set").description("Set of 5 plantable pencils")
                .pointsCost(150).stockAvailable(100).isActive(true).imageUrl("/rewards/pencils.png").build());
        rewardRepository.save(Reward.builder().title("EcoQuest Certificate of Excellence").description("Digital certificate")
                .pointsCost(500).stockAvailable(1000).isActive(true).imageUrl("/rewards/certificate.png").build());
    }

    private void seedDemoQuiz() {
        if (quizRepository.count() > 0) return;
        User admin = userRepository.findByEmail("admin@ecoquest.com").orElse(null);

        Quiz quiz = Quiz.builder()
                .title("Climate Change Basics")
                .description("Test your understanding of climate change fundamentals")
                .category("Climate Change")
                .difficulty("EASY")
                .timeLimitMinutes(10)
                .isPublished(true)
                .createdBy(admin)
                .build();

        quiz.getQuestions().add(Question.builder().quiz(quiz)
                .questionText("Which gas is the primary contributor to global warming?")
                .optionA("Oxygen").optionB("Carbon Dioxide").optionC("Nitrogen").optionD("Helium")
                .correctOption("B").points(10).build());
        quiz.getQuestions().add(Question.builder().quiz(quiz)
                .questionText("What does the 3R principle stand for?")
                .optionA("Reduce, Reuse, Recycle").optionB("Run, Rest, Recover")
                .optionC("Read, Repeat, Recall").optionD("Rain, River, Reservoir")
                .correctOption("A").points(10).build());
        quiz.getQuestions().add(Question.builder().quiz(quiz)
                .questionText("Which renewable energy source uses sunlight?")
                .optionA("Wind").optionB("Solar").optionC("Geothermal").optionD("Tidal")
                .correctOption("B").points(10).build());

        quizRepository.save(quiz);
    }

    private void seedDemoChallenge() {
        if (challengeRepository.count() > 0) return;
        User admin = userRepository.findByEmail("admin@ecoquest.com").orElse(null);

        challengeRepository.save(EcoChallenge.builder()
                .title("Plant a Tree Challenge")
                .description("Plant a sapling in your locality and upload a photo as proof.")
                .category("Tree Plantation")
                .pointsReward(100)
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusMonths(1))
                .createdBy(admin)
                .isActive(true)
                .build());

        challengeRepository.save(EcoChallenge.builder()
                .title("Zero Plastic Week")
                .description("Avoid single-use plastic for 7 days and document your journey.")
                .category("Waste Management")
                .pointsReward(75)
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusWeeks(2))
                .createdBy(admin)
                .isActive(true)
                .build());
    }
}
