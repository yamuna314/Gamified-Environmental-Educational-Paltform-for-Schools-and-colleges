package com.ecoquest.service;

import com.ecoquest.dto.request.LoginRequest;
import com.ecoquest.dto.request.RegisterRequest;
import com.ecoquest.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
