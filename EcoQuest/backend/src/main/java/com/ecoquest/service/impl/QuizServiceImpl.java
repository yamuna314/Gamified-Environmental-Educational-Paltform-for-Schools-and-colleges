package com.ecoquest.service.impl;

import com.ecoquest.dto.request.QuestionRequest;
import com.ecoquest.dto.request.QuizRequest;
import com.ecoquest.dto.request.QuizSubmitRequest;
import com.ecoquest.dto.response.QuizResultResponse;
import com.ecoquest.entity.*;
import com.ecoquest.exception.ResourceNotFoundException;
import com.ecoquest.repository.QuizAttemptRepository;
import com.ecoquest.repository.QuizRepository;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.service.GamificationService;
import com.ecoquest.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class QuizServiceImpl implements QuizService {

    private final QuizRepository quizRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository userRepository;
    private final GamificationService gamificationService;

    @Value("${app.gamification.points.quiz-completion-bonus:20}")
    private int completionBonus;

    @Override
    public Quiz createQuiz(Long teacherId, QuizRequest request) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher not found"));

        Quiz quiz = Quiz.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .difficulty(request.getDifficulty())
                .timeLimitMinutes(request.getTimeLimitMinutes() != null ? request.getTimeLimitMinutes() : 10)
                .isPublished(request.getIsPublished() != null ? request.getIsPublished() : false)
                .createdBy(teacher)
                .questions(new ArrayList<>())
                .build();

        List<Question> questions = new ArrayList<>();
        for (QuestionRequest qr : request.getQuestions()) {
            questions.add(Question.builder()
                    .quiz(quiz)
                    .questionText(qr.getQuestionText())
                    .optionA(qr.getOptionA())
                    .optionB(qr.getOptionB())
                    .optionC(qr.getOptionC())
                    .optionD(qr.getOptionD())
                    .correctOption(qr.getCorrectOption().toUpperCase())
                    .points(qr.getPoints() != null ? qr.getPoints() : 10)
                    .build());
        }
        quiz.setQuestions(questions);
        return quizRepository.save(quiz);
    }

    @Override
    public Quiz updateQuiz(Long quizId, QuizRequest request) {
        Quiz quiz = getQuizById(quizId);
        quiz.setTitle(request.getTitle());
        quiz.setDescription(request.getDescription());
        quiz.setCategory(request.getCategory());
        quiz.setDifficulty(request.getDifficulty());
        if (request.getTimeLimitMinutes() != null) quiz.setTimeLimitMinutes(request.getTimeLimitMinutes());
        if (request.getIsPublished() != null) quiz.setIsPublished(request.getIsPublished());

        if (request.getQuestions() != null) {
            quiz.getQuestions().clear();
            for (QuestionRequest qr : request.getQuestions()) {
                quiz.getQuestions().add(Question.builder()
                        .quiz(quiz)
                        .questionText(qr.getQuestionText())
                        .optionA(qr.getOptionA())
                        .optionB(qr.getOptionB())
                        .optionC(qr.getOptionC())
                        .optionD(qr.getOptionD())
                        .correctOption(qr.getCorrectOption().toUpperCase())
                        .points(qr.getPoints() != null ? qr.getPoints() : 10)
                        .build());
            }
        }
        return quizRepository.save(quiz);
    }

    @Override
    public void deleteQuiz(Long quizId) {
        Quiz quiz = getQuizById(quizId);
        quizRepository.delete(quiz);
    }

    @Override
    public Quiz getQuizById(Long quizId) {
        return quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found: " + quizId));
    }

    @Override
    public List<Quiz> getPublishedQuizzes() {
        return quizRepository.findByIsPublishedTrue();
    }

    @Override
    public List<Quiz> getQuizzesByTeacher(Long teacherId) {
        return quizRepository.findByCreatedById(teacherId);
    }

    @Override
    public QuizResultResponse submitQuizAttempt(Long userId, Long quizId, QuizSubmitRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Quiz quiz = getQuizById(quizId);

        int correct = 0;
        int scorePoints = 0;
        Map<Long, String> answers = request.getAnswers();

        for (Question q : quiz.getQuestions()) {
            String submitted = answers != null ? answers.get(q.getId()) : null;
            if (submitted != null && submitted.equalsIgnoreCase(q.getCorrectOption())) {
                correct++;
                scorePoints += q.getPoints();
            }
        }

        int totalQuestions = quiz.getQuestions().size();
        double percentage = totalQuestions == 0 ? 0 : (correct * 100.0) / totalQuestions;

        // completion bonus if scored above 50%
        int bonus = percentage >= 50 ? completionBonus : 0;
        int totalAwarded = scorePoints + bonus;

        QuizAttempt attempt = QuizAttempt.builder()
                .user(user)
                .quiz(quiz)
                .totalQuestions(totalQuestions)
                .correctAnswers(correct)
                .scorePoints(totalAwarded)
                .percentage(percentage)
                .build();
        quizAttemptRepository.save(attempt);

        int badgesBefore = user.getBadges() != null ? user.getBadges().size() : 0;
        int newTotal = gamificationService.awardPoints(user, totalAwarded, "completing quiz: " + quiz.getTitle());

        return QuizResultResponse.builder()
                .attemptId(attempt.getId())
                .quizId(quiz.getId())
                .quizTitle(quiz.getTitle())
                .totalQuestions(totalQuestions)
                .correctAnswers(correct)
                .scorePoints(totalAwarded)
                .percentage(percentage)
                .totalPointsAfter(newTotal)
                .newBadgesEarned(0) // detailed badge diff surfaced via notifications
                .build();
    }

    @Override
    public List<QuizAttempt> getUserAttempts(Long userId) {
        return quizAttemptRepository.findByUserIdOrderByAttemptedAtDesc(userId);
    }
}
