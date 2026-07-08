package com.ecoquest.service.impl;

import com.ecoquest.entity.Role;
import com.ecoquest.entity.User;
import com.ecoquest.exception.ResourceNotFoundException;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }

    @Override
    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    @Override
    public List<User> getAllByRole(Role role) {
        return userRepository.findByRole(role);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User updateProfile(Long userId, User updates) {
        User user = getById(userId);
        if (updates.getFullName() != null) user.setFullName(updates.getFullName());
        if (updates.getInstitutionName() != null) user.setInstitutionName(updates.getInstitutionName());
        if (updates.getGradeOrClass() != null) user.setGradeOrClass(updates.getGradeOrClass());
        if (updates.getAvatarUrl() != null) user.setAvatarUrl(updates.getAvatarUrl());
        return userRepository.save(user);
    }

    @Override
    public void deactivateUser(Long userId) {
        User user = getById(userId);
        user.setIsActive(false);
        userRepository.save(user);
    }

    @Override
    public void activateUser(Long userId) {
        User user = getById(userId);
        user.setIsActive(true);
        userRepository.save(user);
    }

    @Override
    public void deleteUser(Long userId) {
        User user = getById(userId);
        userRepository.delete(user);
    }

    @Override
    public List<User> getStudentsOfTeacher(Long teacherId) {
        return userRepository.findByTeacherId(teacherId);
    }
}
