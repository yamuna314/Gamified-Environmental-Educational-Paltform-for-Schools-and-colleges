package com.ecoquest.service;

import com.ecoquest.dto.request.QuizRequest;
import com.ecoquest.dto.request.QuizSubmitRequest;
import com.ecoquest.dto.response.QuizResultResponse;
import com.ecoquest.entity.Quiz;
import java.util.List;

public interface QuizService {
    Quiz createQuiz(Long teacherId, QuizRequest request);
    Quiz updateQuiz(Long quizId, QuizRequest request);
    void deleteQuiz(Long quizId);
    Quiz getQuizById(Long quizId);
    List<Quiz> getPublishedQuizzes();
    List<Quiz> getQuizzesByTeacher(Long teacherId);
    QuizResultResponse submitQuizAttempt(Long userId, Long quizId, QuizSubmitRequest request);
    List<com.ecoquest.entity.QuizAttempt> getUserAttempts(Long userId);
}
