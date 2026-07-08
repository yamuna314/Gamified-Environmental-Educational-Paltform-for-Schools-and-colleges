package com.ecoquest.service;

import com.ecoquest.dto.request.ChallengeRequest;
import com.ecoquest.dto.request.ChallengeSubmissionRequest;
import com.ecoquest.dto.request.ReviewSubmissionRequest;
import com.ecoquest.entity.ChallengeSubmission;
import com.ecoquest.entity.EcoChallenge;
import java.util.List;

public interface ChallengeService {
    EcoChallenge createChallenge(Long teacherId, ChallengeRequest request);
    EcoChallenge updateChallenge(Long challengeId, ChallengeRequest request);
    void deleteChallenge(Long challengeId);
    List<EcoChallenge> getActiveChallenges();
    List<EcoChallenge> getChallengesByTeacher(Long teacherId);
    ChallengeSubmission submitChallenge(Long userId, Long challengeId, ChallengeSubmissionRequest request);
    List<ChallengeSubmission> getSubmissionsForChallenge(Long challengeId);
    List<ChallengeSubmission> getSubmissionsByUser(Long userId);
    List<ChallengeSubmission> getPendingSubmissions();
    ChallengeSubmission reviewSubmission(Long submissionId, ReviewSubmissionRequest request);
}
