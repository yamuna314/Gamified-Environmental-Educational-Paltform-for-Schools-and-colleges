# EcoQuest — UML Diagrams

All diagrams are in [Mermaid](https://mermaid.js.org/) syntax and render directly
in GitHub/GitLab Markdown or VS Code with a Mermaid preview extension.

---

## 1. Class Diagram (Core Domain Model)

```mermaid
classDiagram
    class User {
        -Long id
        -String fullName
        -String email
        -String password
        -Role role
        -String institutionName
        -Boolean isActive
        -Integer totalPoints
        -Integer level
        +getId()
        +getTotalPoints()
    }

    class Role {
        <<enumeration>>
        ADMIN
        TEACHER
        STUDENT
    }

    class Quiz {
        -Long id
        -String title
        -String category
        -String difficulty
        -Integer timeLimitMinutes
        -Boolean isPublished
        +getQuestions()
    }

    class Question {
        -Long id
        -String questionText
        -String optionA
        -String optionB
        -String optionC
        -String optionD
        -String correctOption
        -Integer points
    }

    class QuizAttempt {
        -Long id
        -Integer totalQuestions
        -Integer correctAnswers
        -Integer scorePoints
        -Double percentage
        -LocalDateTime attemptedAt
    }

    class EcoChallenge {
        -Long id
        -String title
        -String description
        -Integer pointsReward
        -LocalDate startDate
        -LocalDate endDate
        -Boolean isActive
    }

    class ChallengeSubmission {
        -Long id
        -String submissionText
        -String proofImageUrl
        -SubmissionStatus status
        -String reviewerComment
    }

    class Badge {
        -Long id
        -String name
        -Integer pointsRequired
        -String tier
    }

    class Reward {
        -Long id
        -String title
        -Integer pointsCost
        -Integer stockAvailable
        -Boolean isActive
    }

    class Notification {
        -Long id
        -String title
        -String message
        -String type
        -Boolean isRead
    }

    class GamificationService {
        +awardPoints(User, int, String) int
    }

    class BadgeService {
        +evaluateAndAwardBadges(User) int
    }

    User "1" --> "0..*" QuizAttempt
    User "1" --> "0..*" ChallengeSubmission
    User "0..1" --> "0..*" User : teaches
    User "1" --> "0..*" Notification
    User "*" -- "*" Badge : UserBadge
    User "*" -- "*" Reward : UserReward
    Quiz "1" *-- "1..*" Question
    Quiz "1" --> "0..*" QuizAttempt
    EcoChallenge "1" --> "0..*" ChallengeSubmission
    User "1" --> "1" Role
    GamificationService ..> BadgeService : uses
    GamificationService ..> User : awards points to
```

---

## 2. Use Case Diagram

```mermaid
flowchart LR
    Student((Student))
    Teacher((Teacher))
    Admin((Admin))

    subgraph EcoQuest Platform
        UC1[Register / Login]
        UC2[Attempt Quiz]
        UC3[Submit Eco Challenge]
        UC4[View Leaderboard]
        UC5[Earn Badges]
        UC6[Redeem Rewards]
        UC7[View Notifications]
        UC8[Create/Manage Quiz]
        UC9[Create/Manage Challenge]
        UC10[Review Submissions]
        UC11[Manage Class & Students]
        UC12[Manage Users]
        UC13[Manage Rewards Catalog]
        UC14[View Platform Stats]
    end

    Student --> UC1
    Student --> UC2
    Student --> UC3
    Student --> UC4
    Student --> UC5
    Student --> UC6
    Student --> UC7

    Teacher --> UC1
    Teacher --> UC7
    Teacher --> UC8
    Teacher --> UC9
    Teacher --> UC10
    Teacher --> UC11
    Teacher --> UC4

    Admin --> UC1
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
    Admin --> UC4
```

---

## 3. Sequence Diagram — Student Attempts a Quiz

```mermaid
sequenceDiagram
    actor S as Student
    participant FE as React Frontend
    participant API as QuizController
    participant SVC as QuizService
    participant GAM as GamificationService
    participant BADGE as BadgeService
    participant DB as MySQL

    S->>FE: Selects quiz, answers questions, clicks Submit
    FE->>API: POST /api/student/quizzes/{id}/submit (answers)
    API->>SVC: submitQuizAttempt(userId, quizId, answers)
    SVC->>DB: fetch Quiz + Questions
    SVC->>SVC: grade answers, compute score & percentage
    SVC->>DB: save QuizAttempt
    SVC->>GAM: awardPoints(user, scorePoints, reason)
    GAM->>DB: update user.totalPoints & level
    GAM->>BADGE: evaluateAndAwardBadges(user)
    BADGE->>DB: check thresholds, insert new UserBadge rows
    BADGE-->>GAM: badges awarded count
    GAM-->>SVC: new total points
    SVC-->>API: QuizResultResponse
    API-->>FE: 200 OK (result JSON)
    FE-->>S: Shows score, points earned, redirect to result page
```

---

## 4. Sequence Diagram — Teacher Reviews a Challenge Submission

```mermaid
sequenceDiagram
    actor T as Teacher
    participant FE as React Frontend
    participant API as ChallengeController
    participant SVC as ChallengeService
    participant GAM as GamificationService
    participant NOTIF as NotificationService
    participant DB as MySQL

    T->>FE: Opens "Review Submissions", clicks Approve
    FE->>API: PATCH /api/teacher/challenges/submissions/{id}/review
    API->>SVC: reviewSubmission(id, status=APPROVED)
    SVC->>DB: update submission status & reviewedAt
    alt status == APPROVED
        SVC->>GAM: awardPoints(student, challenge.pointsReward)
        GAM->>DB: update totalPoints, level
        GAM->>NOTIF: notify "Points Earned"
    else status == REJECTED
        SVC->>NOTIF: notify "Submission Rejected"
    end
    SVC-->>API: updated ChallengeSubmission
    API-->>FE: 200 OK
    FE-->>T: Submission list refreshes
```

---

## 5. Activity Diagram — Overall Student Journey

```mermaid
flowchart TD
    A[Register / Login] --> B{Choose Activity}
    B --> C[Take a Quiz]
    B --> D[Submit Eco Challenge]
    C --> E[Auto-graded, Points Awarded]
    D --> F{Teacher Reviews}
    F -->|Approved| G[Points Awarded]
    F -->|Rejected| H[Notification Sent]
    E --> I[Check Badge Thresholds]
    G --> I
    I -->|Threshold Crossed| J[New Badge Awarded + Notification]
    I -->|Not Crossed| K[Continue]
    J --> L[View Leaderboard Rank]
    K --> L
    L --> M{Enough Points?}
    M -->|Yes| N[Redeem Reward]
    M -->|No| B
    N --> O[Reward Stock Decremented, Points Deducted]
    O --> B
```
