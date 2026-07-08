package com.ecoquest.controller;

import com.ecoquest.dto.request.ChallengeRequest;
import com.ecoquest.dto.request.ChallengeSubmissionRequest;
import com.ecoquest.dto.request.ReviewSubmissionRequest;
import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.entity.ChallengeSubmission;
import com.ecoquest.entity.EcoChallenge;
import com.ecoquest.service.ChallengeService;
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
@Tag(name = "Eco Challenges", description = "Real-world environmental action challenges & submissions")
public class ChallengeController {

    private final ChallengeService challengeService;

    @GetMapping("/api/challenges")
    public ResponseEntity<ApiResponse<List<EcoChallenge>>> getActiveChallenges() {
        return ResponseEntity.ok(ApiResponse.success("Challenges fetched", challengeService.getActiveChallenges()));
    }

    @PostMapping("/api/student/challenges/{id}/submit")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<ChallengeSubmission>> submitChallenge(@PathVariable Long id,
                                                                             @RequestBody ChallengeSubmissionRequest request) {
        ChallengeSubmission submission = challengeService.submitChallenge(SecurityUtils.getCurrentUserId(), id, request);
        return ResponseEntity.ok(ApiResponse.success("Challenge submitted for review", submission));
    }

    @GetMapping("/api/student/challenges/my-submissions")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN')")
    public ResponseEntity<ApiResponse<List<ChallengeSubmission>>> mySubmissions() {
        List<ChallengeSubmission> subs = challengeService.getSubmissionsByUser(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Submissions fetched", subs));
    }

    // Teacher/Admin
    @PostMapping("/api/teacher/challenges")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<EcoChallenge>> createChallenge(@Valid @RequestBody ChallengeRequest request) {
        EcoChallenge challenge = challengeService.createChallenge(SecurityUtils.getCurrentUserId(), request);
        return ResponseEntity.ok(ApiResponse.success("Challenge created", challenge));
    }

    @PutMapping("/api/teacher/challenges/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<EcoChallenge>> updateChallenge(@PathVariable Long id, @Valid @RequestBody ChallengeRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Challenge updated", challengeService.updateChallenge(id, request)));
    }

    @DeleteMapping("/api/teacher/challenges/{id}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteChallenge(@PathVariable Long id) {
        challengeService.deleteChallenge(id);
        return ResponseEntity.ok(ApiResponse.success("Challenge deleted", null));
    }

    @GetMapping("/api/teacher/challenges")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<List<EcoChallenge>>> myChallenges() {
        List<EcoChallenge> challenges = challengeService.getChallengesByTeacher(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Challenges fetched", challenges));
    }

    @GetMapping("/api/teacher/challenges/{id}/submissions")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<List<ChallengeSubmission>>> submissionsForChallenge(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Submissions fetched", challengeService.getSubmissionsForChallenge(id)));
    }

    @GetMapping("/api/teacher/challenges/submissions/pending")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<List<ChallengeSubmission>>> pendingSubmissions() {
        return ResponseEntity.ok(ApiResponse.success("Pending submissions fetched", challengeService.getPendingSubmissions()));
    }

    @PatchMapping("/api/teacher/challenges/submissions/{id}/review")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
    public ResponseEntity<ApiResponse<ChallengeSubmission>> reviewSubmission(@PathVariable Long id,
                                                                              @RequestBody ReviewSubmissionRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Submission reviewed", challengeService.reviewSubmission(id, request)));
    }
}
