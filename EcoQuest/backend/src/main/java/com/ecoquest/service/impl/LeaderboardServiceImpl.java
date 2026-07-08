package com.ecoquest.service.impl;

import com.ecoquest.dto.response.LeaderboardEntry;
import com.ecoquest.entity.Role;
import com.ecoquest.entity.User;
import com.ecoquest.repository.UserRepository;
import com.ecoquest.service.LeaderboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeaderboardServiceImpl implements LeaderboardService {

    private final UserRepository userRepository;

    @Override
    public List<LeaderboardEntry> getGlobalLeaderboard(int limit) {
        List<User> topStudents = userRepository.findByRoleOrderByTotalPointsDesc(Role.STUDENT, PageRequest.of(0, limit));
        return buildEntries(topStudents);
    }

    @Override
    public List<LeaderboardEntry> getClassLeaderboard(Long teacherId, int limit) {
        List<User> students = userRepository.findByTeacherId(teacherId).stream()
                .sorted((a, b) -> b.getTotalPoints() - a.getTotalPoints())
                .limit(limit)
                .collect(Collectors.toList());
        return buildEntries(students);
    }

    private List<LeaderboardEntry> buildEntries(List<User> users) {
        List<LeaderboardEntry> entries = new ArrayList<>();
        int rank = 1;
        for (User u : users) {
            entries.add(LeaderboardEntry.builder()
                    .rank(rank++)
                    .userId(u.getId())
                    .fullName(u.getFullName())
                    .institutionName(u.getInstitutionName())
                    .totalPoints(u.getTotalPoints())
                    .level(u.getLevel())
                    .avatarUrl(u.getAvatarUrl())
                    .build());
        }
        return entries;
    }
}
