package com.ecoquest.repository;

import com.ecoquest.entity.SchoolClass;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SchoolClassRepository extends JpaRepository<SchoolClass, Long> {
    List<SchoolClass> findByTeacherId(Long teacherId);
    Optional<SchoolClass> findByClassCode(String classCode);
}
