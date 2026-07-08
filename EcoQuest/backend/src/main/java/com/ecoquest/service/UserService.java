package com.ecoquest.service;

import com.ecoquest.entity.Role;
import com.ecoquest.entity.User;
import java.util.List;

public interface UserService {
    User getById(Long id);
    User getByEmail(String email);
    List<User> getAllByRole(Role role);
    List<User> getAllUsers();
    User updateProfile(Long userId, User updates);
    void deactivateUser(Long userId);
    void activateUser(Long userId);
    void deleteUser(Long userId);
    List<User> getStudentsOfTeacher(Long teacherId);
}
