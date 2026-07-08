package com.ecoquest.controller;

import com.ecoquest.dto.response.ApiResponse;
import com.ecoquest.entity.SchoolClass;
import com.ecoquest.entity.User;
import com.ecoquest.repository.SchoolClassRepository;
import com.ecoquest.service.UserService;
import com.ecoquest.util.SecurityUtils;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/teacher")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('TEACHER','ADMIN')")
@Tag(name = "Teacher", description = "Teacher dashboard: class & student management")
public class TeacherController {

    private final UserService userService;
    private final SchoolClassRepository schoolClassRepository;

    @GetMapping("/students")
    public ResponseEntity<ApiResponse<List<User>>> getMyStudents() {
        List<User> students = userService.getStudentsOfTeacher(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Students fetched", students));
    }

    @PostMapping("/classes")
    public ResponseEntity<ApiResponse<SchoolClass>> createClass(@RequestBody SchoolClass request) {
        User teacher = userService.getById(SecurityUtils.getCurrentUserId());
        SchoolClass schoolClass = SchoolClass.builder()
                .className(request.getClassName())
                .classCode(UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .teacher(teacher)
                .build();
        return ResponseEntity.ok(ApiResponse.success("Class created", schoolClassRepository.save(schoolClass)));
    }

    @GetMapping("/classes")
    public ResponseEntity<ApiResponse<List<SchoolClass>>> myClasses() {
        List<SchoolClass> classes = schoolClassRepository.findByTeacherId(SecurityUtils.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Classes fetched", classes));
    }
}
