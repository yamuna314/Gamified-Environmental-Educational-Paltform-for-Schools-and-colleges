package com.ecoquest.repository;

import com.ecoquest.entity.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByIsPublishedTrue();
    List<Quiz> findByCreatedById(Long teacherId);
    List<Quiz> findByCategory(String category);
}
