package com.ecoquest.repository;

import com.ecoquest.entity.EcoChallenge;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EcoChallengeRepository extends JpaRepository<EcoChallenge, Long> {
    List<EcoChallenge> findByIsActiveTrue();
    List<EcoChallenge> findByCreatedById(Long teacherId);
}
