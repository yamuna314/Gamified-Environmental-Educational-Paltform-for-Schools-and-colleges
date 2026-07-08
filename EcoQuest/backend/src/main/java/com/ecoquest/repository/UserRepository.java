package com.ecoquest.repository;

import com.ecoquest.entity.Role;
import com.ecoquest.entity.User;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);
    List<User> findByRole(Role role);
    List<User> findByTeacherId(Long teacherId);
    List<User> findTop50ByRoleOrderByTotalPointsDesc(Role role);
    List<User> findByRoleOrderByTotalPointsDesc(Role role, Pageable pageable);
}
