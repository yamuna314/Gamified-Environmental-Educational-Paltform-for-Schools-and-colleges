package com.ecoquest.repository;

import com.ecoquest.entity.ChallengeSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChallengeSubmissionRepository extends JpaRepository<ChallengeSubmission, Long> {
    List<ChallengeSubmission> findByUserId(Long userId);
    List<ChallengeSubmission> findByChallengeId(Long challengeId);
    List<ChallengeSubmission> findByStatus(ChallengeSubmission.SubmissionStatus status);
    boolean existsByChallengeIdAndUserId(Long challengeId, Long userId);
}
