package com.ecoquest.service.impl;

import com.ecoquest.dto.request.LoginRequest;
import com.ecoquest.dto.request.RegisterRequest;
import com.ecoquest.dto.response.AuthResponse;
import com.ecoquest.entity.Role;
import com.ecoquest.entity.SchoolClass;
import com.ecoquest.entity.User;
import com.ecoquest.exception.BadRequestException;
import com.ecoquest.exception.ResourceNotFoundException;
import com.ecoquest.repository.SchoolClassRepository;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.security.CustomUserDetails;
import com.ecoquest.security.JwtUtil;
import com.ecoquest.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final SchoolClassRepository schoolClassRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        User.UserBuilder builder = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .institutionName(request.getInstitutionName())
                .gradeOrClass(request.getGradeOrClass())
                .totalPoints(0)
                .level(1)
                .isActive(true);

        // If a student registers with a class code, link them to that teacher
        if (request.getRole() == Role.STUDENT && request.getClassCode() != null && !request.getClassCode().isBlank()) {
            SchoolClass schoolClass = schoolClassRepository.findByClassCode(request.getClassCode())
                    .orElseThrow(() -> new ResourceNotFoundException("Invalid class code"));
            builder.teacher(schoolClass.getTeacher());
        }

        User user = userRepository.save(builder.build());
        String token = jwtUtil.generateToken(new CustomUserDetails(user), user.getId(), user.getRole().name());

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .totalPoints(user.getTotalPoints())
                .level(user.getLevel())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String token = jwtUtil.generateToken(new CustomUserDetails(user), user.getId(), user.getRole().name());

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .totalPoints(user.getTotalPoints())
                .level(user.getLevel())
                .build();
    }
}
