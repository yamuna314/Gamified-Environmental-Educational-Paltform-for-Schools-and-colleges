# EcoQuest — Entity Relationship (ER) Diagram

This diagram is written in [Mermaid](https://mermaid.js.org/) syntax. It renders
natively on GitHub, GitLab, and most modern Markdown viewers (including VS Code
with the "Markdown Preview Mermaid Support" extension).

```mermaid
erDiagram
    USERS ||--o{ USERS : "teaches (teacher_id)"
    USERS ||--o{ SCHOOL_CLASSES : "creates"
    USERS ||--o{ QUIZZES : "creates"
    USERS ||--o{ ECO_CHALLENGES : "creates"
    USERS ||--o{ QUIZ_ATTEMPTS : "attempts"
    USERS ||--o{ CHALLENGE_SUBMISSIONS : "submits"
    USERS ||--o{ USER_BADGES : "earns"
    USERS ||--o{ USER_REWARDS : "redeems"
    USERS ||--o{ NOTIFICATIONS : "receives"

    QUIZZES ||--o{ QUESTIONS : "contains"
    QUIZZES ||--o{ QUIZ_ATTEMPTS : "attempted via"

    ECO_CHALLENGES ||--o{ CHALLENGE_SUBMISSIONS : "receives"

    BADGES ||--o{ USER_BADGES : "awarded as"
    REWARDS ||--o{ USER_REWARDS : "redeemed as"

    USERS {
        bigint id PK
        varchar full_name
        varchar email UK
        varchar password
        enum role "ADMIN, TEACHER, STUDENT"
        varchar institution_name
        varchar grade_or_class
        boolean is_active
        int total_points
        int level
        varchar avatar_url
        bigint teacher_id FK
        datetime created_at
        datetime updated_at
    }

    SCHOOL_CLASSES {
        bigint id PK
        varchar class_name
        varchar class_code UK
        bigint teacher_id FK
        datetime created_at
    }

    QUIZZES {
        bigint id PK
        varchar title
        varchar description
        varchar category
        varchar difficulty
        int time_limit_minutes
        boolean is_published
        bigint created_by FK
        datetime created_at
    }

    QUESTIONS {
        bigint id PK
        bigint quiz_id FK
        varchar question_text
        varchar option_a
        varchar option_b
        varchar option_c
        varchar option_d
        char correct_option
        int points
    }

    QUIZ_ATTEMPTS {
        bigint id PK
        bigint user_id FK
        bigint quiz_id FK
        int total_questions
        int correct_answers
        int score_points
        double percentage
        datetime attempted_at
    }

    ECO_CHALLENGES {
        bigint id PK
        varchar title
        varchar description
        varchar category
        int points_reward
        date start_date
        date end_date
        bigint created_by FK
        boolean is_active
        datetime created_at
    }

    CHALLENGE_SUBMISSIONS {
        bigint id PK
        bigint challenge_id FK
        bigint user_id FK
        varchar submission_text
        varchar proof_image_url
        enum status "PENDING, APPROVED, REJECTED"
        varchar reviewer_comment
        datetime submitted_at
        datetime reviewed_at
    }

    BADGES {
        bigint id PK
        varchar name
        varchar description
        varchar icon_url
        int points_required
        varchar tier "BRONZE, SILVER, GOLD, PLATINUM"
    }

    USER_BADGES {
        bigint id PK
        bigint user_id FK
        bigint badge_id FK
        datetime earned_at
    }

    REWARDS {
        bigint id PK
        varchar title
        varchar description
        int points_cost
        varchar image_url
        int stock_available
        boolean is_active
    }

    USER_REWARDS {
        bigint id PK
        bigint user_id FK
        bigint reward_id FK
        varchar redemption_status
        datetime redeemed_at
    }

    NOTIFICATIONS {
        bigint id PK
        bigint user_id FK
        varchar title
        varchar message
        varchar type "QUIZ, CHALLENGE, BADGE, REWARD, SYSTEM"
        boolean is_read
        datetime created_at
    }
```

## Key Relationships Explained

- **USERS ↔ USERS (self-reference):** A `STUDENT` row may point to a `teacher_id`
  referencing another `USERS` row with role `TEACHER`, modeling class membership.
- **USERS → SCHOOL_CLASSES:** A teacher can own multiple classes, each with a
  unique `class_code` students use during registration to join.
- **QUIZZES → QUESTIONS:** One-to-many; a quiz is composed of multiple MCQ questions.
- **USERS + QUIZZES → QUIZ_ATTEMPTS:** Many-to-many resolved through an
  attempt record capturing score/percentage per attempt.
- **USERS + ECO_CHALLENGES → CHALLENGE_SUBMISSIONS:** Many-to-many with a
  uniqueness constraint (one submission per user per challenge), plus a
  moderation workflow (`PENDING → APPROVED/REJECTED`).
- **USERS + BADGES → USER_BADGES:** Many-to-many join table recording when a
  badge was earned; a unique constraint prevents duplicate awarding.
- **USERS + REWARDS → USER_REWARDS:** Many-to-many join table recording each
  redemption transaction and its fulfillment status.
- **NOTIFICATIONS:** One-to-many from USERS; system-generated events (points
  earned, badge unlocked, submission reviewed, etc.).
