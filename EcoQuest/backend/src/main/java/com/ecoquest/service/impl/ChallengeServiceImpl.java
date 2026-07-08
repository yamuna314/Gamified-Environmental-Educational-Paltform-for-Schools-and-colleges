package com.ecoquest.service.impl;

import com.ecoquest.dto.request.ChallengeRequest;
import com.ecoquest.dto.request.ChallengeSubmissionRequest;
import com.ecoquest.dto.request.ReviewSubmissionRequest;
import com.ecoquest.entity.ChallengeSubmission;
import com.ecoquest.entity.EcoChallenge;
import com.ecoquest.entity.User;
import com.ecoquest.exception.BadRequestException;
import com.ecoquest.exception.ResourceNotFoundException;
import com.ecoquest.repository.ChallengeSubmissionRepository;
import com.ecoquest.repository.EcoChallengeRepository;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.service.ChallengeService;
import com.ecoquest.service.GamificationService;
import com.ecoquest.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChallengeServiceImpl implements ChallengeService {

    private final EcoChallengeRepository challengeRepository;
    private final ChallengeSubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final GamificationService gamificationService;
    private final NotificationService notificationService;

    @Override
    public EcoChallenge createChallenge(Long teacherId, ChallengeRequest request) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));
        EcoChallenge challenge = EcoChallenge.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .pointsReward(request.getPointsReward() != null ? request.getPointsReward() : 50)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .createdBy(teacher)
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();
        return challengeRepository.save(challenge);
    }

    @Override
    public EcoChallenge updateChallenge(Long challengeId, ChallengeRequest request) {
        EcoChallenge challenge = challengeRepository.findById(challengeId)
                .orElseThrow(() -> new ResourceNotFoundException("Challenge not found"));
        challenge.setTitle(request.getTitle());
        challenge.setDescription(request.getDescription());
        challenge.setCategory(request.getCategory());
        if (request.getPointsReward() != null) challenge.setPointsReward(request.getPointsReward());
        challenge.setStartDate(request.getStartDate());
        challenge.setEndDate(request.getEndDate());
        if (request.getIsActive() != null) challenge.setIsActive(request.getIsActive());
        return challengeRepository.save(challenge);
    }

    @Override
    public void deleteChallenge(Long challengeId) {
        EcoChallenge challenge = challengeRepository.findById(challengeId)
                .orElseThrow(() -> new ResourceNotFoundException("Challenge not found"));
        challengeRepository.delete(challenge);
    }

    @Override
    public List<EcoChallenge> getActiveChallenges() {
        return challengeRepository.findByIsActiveTrue();
    }

    @Override
    public List<EcoChallenge> getChallengesByTeacher(Long teacherId) {
        return challengeRepository.findByCreatedById(teacherId);
    }

    @Override
    public ChallengeSubmission submitChallenge(Long userId, Long challengeId, ChallengeSubmissionRequest request) {
        if (submissionRepository.existsByChallengeIdAndUserId(challengeId, userId)) {
            throw new BadRequestException("You have already submitted this challenge");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        EcoChallenge challenge = challengeRepository.findById(challengeId)
                .orElseThrow(() -> new ResourceNotFoundException("Challenge not found"));

        ChallengeSubmission submission = ChallengeSubmission.builder()
                .challenge(challenge)
                .user(user)
                .submissionText(request.getSubmissionText())
                .proofImageUrl(request.getProofImageUrl())
                .status(ChallengeSubmission.SubmissionStatus.PENDING)
                .build();
        return submissionRepository.save(submission);
    }

    @Override
    public List<ChallengeSubmission> getSubmissionsForChallenge(Long challengeId) {
        return submissionRepository.findByChallengeId(challengeId);
    }

    @Override
    public List<ChallengeSubmission> getSubmissionsByUser(Long userId) {
        return submissionRepository.findByUserId(userId);
    }

    @Override
    public List<ChallengeSubmission> getPendingSubmissions() {
        return submissionRepository.findByStatus(ChallengeSubmission.SubmissionStatus.PENDING);
    }

    @Override
    public ChallengeSubmission reviewSubmission(Long submissionId, ReviewSubmissionRequest request) {
        ChallengeSubmission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new ResourceNotFoundException("Submission not found"));

        ChallengeSubmission.SubmissionStatus status = ChallengeSubmission.SubmissionStatus.valueOf(request.getStatus().toUpperCase());
        submission.setStatus(status);
        submission.setReviewerComment(request.getReviewerComment());
        submission.setReviewedAt(java.time.LocalDateTime.now());
        submissionRepository.save(submission);

        if (status == ChallengeSubmission.SubmissionStatus.APPROVED) {
            User user = submission.getUser();
            int points = submission.getChallenge().getPointsReward();
            gamificationService.awardPoints(user, points, "completing challenge: " + submission.getChallenge().getTitle());
        } else if (status == ChallengeSubmission.SubmissionStatus.REJECTED) {
            notificationService.createNotification(
                    submission.getUser().getId(),
                    "Challenge Submission Rejected",
                    "Your submission for '" + submission.getChallenge().getTitle() + "' was rejected. " +
                            (request.getReviewerComment() != null ? request.getReviewerComment() : ""),
                    "CHALLENGE"
            );
        }
        return submission;
    }
}
