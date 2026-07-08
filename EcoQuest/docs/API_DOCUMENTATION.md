# EcoQuest — API Documentation

Base URL (local): `http://localhost:8080/api`
Interactive Swagger UI: `http://localhost:8080/swagger-ui.html`
OpenAPI JSON: `http://localhost:8080/api-docs`

## Authentication

All endpoints except `/api/auth/**` require a JWT bearer token:

```
Authorization: Bearer <token>
```

Obtain a token via `/api/auth/login` or `/api/auth/register`.

Standard response envelope used by every endpoint:
```json
{
  "success": true,
  "message": "Human readable message",
  "data": { },
  "timestamp": "2026-07-07T10:00:00"
}
```

---

## 1. Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user (STUDENT/TEACHER/ADMIN) |
| POST | `/api/auth/login` | Public | Authenticate and receive a JWT |

**Register Request Body**
```json
{
  "fullName": "Ravi Shankar",
  "email": "ravi@example.com",
  "password": "Secret@123",
  "role": "STUDENT",
  "institutionName": "Green Valley High School",
  "gradeOrClass": "10-A",
  "classCode": "AB12CD34"
}
```

**Login Request Body**
```json
{ "email": "ravi@example.com", "password": "Secret@123" }
```

**Auth Response Data**
```json
{
  "token": "eyJhbGciOi...",
  "userId": 5,
  "fullName": "Ravi Shankar",
  "email": "ravi@example.com",
  "role": "STUDENT",
  "totalPoints": 0,
  "level": 1
}
```

---

## 2. User Profile

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/users/me` | Authenticated | Get current user profile |
| PUT | `/api/users/me` | Authenticated | Update profile (name, institution, grade, avatar) |

---

## 3. Quizzes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/quizzes` | Authenticated | List all published quizzes |
| GET | `/api/quizzes/{id}` | Authenticated | Get quiz detail with questions |
| POST | `/api/student/quizzes/{id}/submit` | STUDENT/ADMIN | Submit answers, get auto-graded result |
| GET | `/api/student/quizzes/attempts` | STUDENT/ADMIN | Get my quiz attempt history |
| POST | `/api/teacher/quizzes` | TEACHER/ADMIN | Create a quiz with questions |
| PUT | `/api/teacher/quizzes/{id}` | TEACHER/ADMIN | Update a quiz |
| DELETE | `/api/teacher/quizzes/{id}` | TEACHER/ADMIN | Delete a quiz |
| GET | `/api/teacher/quizzes` | TEACHER/ADMIN | List quizzes created by me |

**Submit Quiz Body**
```json
{ "answers": { "1": "B", "2": "A", "3": "B" } }
```
(keys are question IDs, values are the selected option letter)

**Quiz Result Response**
```json
{
  "attemptId": 12,
  "quizId": 1,
  "quizTitle": "Climate Change Basics",
  "totalQuestions": 3,
  "correctAnswers": 3,
  "scorePoints": 50,
  "percentage": 100.0,
  "totalPointsAfter": 150,
  "newBadgesEarned": 0
}
```

**Create Quiz Body**
```json
{
  "title": "Water Conservation",
  "description": "Learn how to save water",
  "category": "Water Conservation",
  "difficulty": "MEDIUM",
  "timeLimitMinutes": 10,
  "isPublished": true,
  "questions": [
    {
      "questionText": "What % of Earth's water is freshwater?",
      "optionA": "3%", "optionB": "10%", "optionC": "50%", "optionD": "97%",
      "correctOption": "A", "points": 10
    }
  ]
}
```

---

## 4. Eco Challenges

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/challenges` | Authenticated | List active eco challenges |
| POST | `/api/student/challenges/{id}/submit` | STUDENT/ADMIN | Submit proof of completion |
| GET | `/api/student/challenges/my-submissions` | STUDENT/ADMIN | My submission history |
| POST | `/api/teacher/challenges` | TEACHER/ADMIN | Create a challenge |
| PUT | `/api/teacher/challenges/{id}` | TEACHER/ADMIN | Update a challenge |
| DELETE | `/api/teacher/challenges/{id}` | TEACHER/ADMIN | Delete a challenge |
| GET | `/api/teacher/challenges` | TEACHER/ADMIN | List challenges created by me |
| GET | `/api/teacher/challenges/{id}/submissions` | TEACHER/ADMIN | Submissions for one challenge |
| GET | `/api/teacher/challenges/submissions/pending` | TEACHER/ADMIN | All pending submissions |
| PATCH | `/api/teacher/challenges/submissions/{id}/review` | TEACHER/ADMIN | Approve/reject a submission |

**Submit Challenge Body**
```json
{ "submissionText": "Planted a neem sapling near my house", "proofImageUrl": "https://..." }
```

**Review Submission Body**
```json
{ "status": "APPROVED", "reviewerComment": "Great job!" }
```
Approving automatically awards the challenge's `pointsReward` points to the student.

---

## 5. Leaderboard

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/leaderboard/global?limit=50` | Authenticated | Top students platform-wide |
| GET | `/api/leaderboard/class?limit=50` | TEACHER/ADMIN | Top students in the teacher's own class |

---

## 6. Badges

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/badges/my-badges` | Authenticated | Badges earned by the current user |

Badges are awarded automatically whenever a user's `totalPoints` crosses a
badge's `pointsRequired` threshold (see `GamificationService`).

---

## 7. Rewards

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/rewards` | Authenticated | List active rewards in the catalog |
| POST | `/api/student/rewards/{id}/redeem` | STUDENT/ADMIN | Redeem a reward using points |
| GET | `/api/student/rewards/my-redemptions` | STUDENT/ADMIN | My redemption history |
| POST | `/api/admin/rewards` | ADMIN | Create a new reward |
| PUT | `/api/admin/rewards/{id}` | ADMIN | Update a reward |
| DELETE | `/api/admin/rewards/{id}` | ADMIN | Delete a reward |

---

## 8. Notifications

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/notifications` | Authenticated | All my notifications, newest first |
| GET | `/api/notifications/unread-count` | Authenticated | Count of unread notifications |
| PATCH | `/api/notifications/{id}/read` | Authenticated | Mark one notification as read |
| PATCH | `/api/notifications/read-all` | Authenticated | Mark all as read |

---

## 9. Teacher — Classes & Students

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/teacher/students` | TEACHER/ADMIN | List students linked to this teacher |
| POST | `/api/teacher/classes` | TEACHER/ADMIN | Create a class (generates a join code) |
| GET | `/api/teacher/classes` | TEACHER/ADMIN | List my classes |

---

## 10. Admin

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/admin/dashboard-stats` | ADMIN | Platform-wide counts (users, quizzes, etc.) |
| GET | `/api/admin/users` | ADMIN | List all users |
| GET | `/api/admin/users/role/{role}` | ADMIN | List users filtered by role |
| PATCH | `/api/admin/users/{id}/deactivate` | ADMIN | Deactivate a user account |
| PATCH | `/api/admin/users/{id}/activate` | ADMIN | Reactivate a user account |
| DELETE | `/api/admin/users/{id}` | ADMIN | Permanently delete a user |

---

## Error Responses

| HTTP Status | Meaning |
|---|---|
| 400 | Bad request / validation failure (`data` contains field errors) |
| 401 | Missing/invalid/expired JWT, or bad login credentials |
| 403 | Authenticated but insufficient role permissions |
| 404 | Resource not found |
| 500 | Unexpected server error |

Example validation error:
```json
{
  "success": false,
  "message": "Validation failed",
  "data": { "email": "Email should be valid", "password": "Password must be at least 6 characters" },
  "timestamp": "2026-07-07T10:00:00"
}
```
