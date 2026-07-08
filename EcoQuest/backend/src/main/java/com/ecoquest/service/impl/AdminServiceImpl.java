package com.ecoquest.service.impl;

import com.ecoquest.dto.response.DashboardStatsResponse;
import com.ecoquest.entity.ChallengeSubmission;
import com.ecoquest.entity.Role;
import com.ecoquest.repository.*;
import com.ecoquest.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final QuizRepository quizRepository;
    private final EcoChallengeRepository challengeRepository;
    private final ChallengeSubmissionRepository submissionRepository;
    private final UserBadgeRepository userBadgeRepository;

    @Override
    public DashboardStatsResponse getDashboardStats() {
        long totalUsers = userRepository.count();
        long totalStudents = userRepository.findByRole(Role.STUDENT).size();
        long totalTeachers = userRepository.findByRole(Role.TEACHER).size();
        long totalQuizzes = quizRepository.count();
        long totalChallenges = challengeRepository.count();
        long pendingSubmissions = submissionRepository.findByStatus(ChallengeSubmission.SubmissionStatus.PENDING).size();
        long totalBadgesAwarded = userBadgeRepository.count();

        return DashboardStatsResponse.builder()
                .totalUsers(totalUsers)
                .totalStudents(totalStudents)
                .totalTeachers(totalTeachers)
                .totalQuizzes(totalQuizzes)
                .totalChallenges(totalChallenges)
                .pendingSubmissions(pendingSubmissions)
                .totalBadgesAwarded(totalBadgesAwarded)
                .build();
    }
}
