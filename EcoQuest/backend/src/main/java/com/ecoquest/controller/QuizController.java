package com.ecoquest.controller;

import com.ecoquest.dto.request.QuizRequest;
import com.ecoquest.dto.request.QuizSubmitRequest;
import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.dto.response.QuizResultResponse;
import com.ecoquest.entity.Quiz;
import com.ecoquest.entity.QuizAttempt;
import com.ecoquest.service.QuizService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "Quizzes", description = "Quiz creation (teacher/admin) and attempt submission (student)")
public class QuizController {

    private final QuizService quizService;

    // ----- Public/Student endpoints -----
    @GetMapping("/api/quizzes")
    public ResponseEntity<ApiResponse<List<Quiz>>> getPublishedQuizzes() {
        return ResponseEntity.ok(ApiResponse.success("Quizzes fetched", quizService.getPublishedQuizzes()));
    }

    @GetMapping("/api/quizzes/{id}")
    public ResponseEntity<ApiResponse<Quiz>> getQuiz(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Quiz fetched", quizService.getQuizById(id)));
    }

    @PostMapping("/api/student/quizzes/{id}/submit")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<QuizResultResponse>> submitQuiz(@PathVariable Long id,
                                                                       @RequestBody QuizSubmitRequest request) {
        QuizResultResponse result = quizService.submitQuizAttempt(SecurityUtils.getCurrentUserId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Quiz submitted", result));
    }

    @GetMapping("/api/student/quizzes/attempts")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<List<QuizAttempt>>> myAttempts() {
        List<QuizAttempt> attempts = quizService.getUserAttempts(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Attempts fetched", attempts));
    }

    // ----- Teacher/Admin endpoints -----
    @PostMapping("/api/teacher/quizzes")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<Quiz>> createQuiz(@Valid @RequestBody QuizRequest request) {
        Quiz quiz = quizService.createQuiz(SecurityUtils.getCurrentUserId(), request);
        return ResponseEntity.ok(ApiResponse.success("Quiz created", quiz));
    }

    @PutMapping("/api/teacher/quizzes/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<Quiz>> updateQuiz(@PathVariable Long id, @Valid @RequestBody QuizRequest request) {
        Quiz quiz = quizService.updateQuiz(id, request);
        return ResponseEntity.ok(ApiResponse.success("Quiz updated", quiz));
    }

    @DeleteMapping("/api/teacher/quizzes/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteQuiz(@PathVariable Long id) {
        quizService.deleteQuiz(id);
        return ResponseEntity.ok(ApiResponse.success("Quiz deleted", null));
    }

    @GetMapping("/api/teacher/quizzes")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<List<Quiz>>> myQuizzes() {
        List<Quiz> quizzes = quizService.getQuizzesByTeacher(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Quizzes fetched", quizzes));
    }
}
