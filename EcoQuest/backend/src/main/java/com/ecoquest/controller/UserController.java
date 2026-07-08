package com.ecoquest.controller;

import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.entity.User;
import com.ecoquest.service.UserService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "Users", description = "Profile management for any authenticated user")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<User>> getMyProfile() {
        User user = userService.getById(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Profile fetched", user));
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<User>> updateMyProfile(@RequestBody User updates) {
        User user = userService.updateProfile(SecurityUtils.getCurrentUserId(), updates);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", user));
    }
}
