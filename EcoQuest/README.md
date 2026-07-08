# 🌱 EcoQuest — Gamified Environmental Education Platform

**Project Name:** EcoQuest
**Project Title:** Gamified Environmental Education Platform for Schools and Colleges
**Built for:** Smart India Hackathon (SIH) Submission

EcoQuest is a full-stack web platform that makes environmental education fun and
measurable through quizzes, real-world eco challenges, points, levels, badges,
a leaderboard, and a redeemable rewards store — with dedicated dashboards for
Students, Teachers, and Admins.

---

## 🧱 Tech Stack

| Layer            | Technology                                   |
|-------------------|-----------------------------------------------|
| Frontend          | React.js, React Router, React-Bootstrap, Bootstrap 5, Axios |
| Backend           | Spring Boot 3 (Java 17), Spring Security, JWT |
| Database          | MySQL 8                                       |
| ORM               | Spring Data JPA / Hibernate                   |
| API Docs          | Springdoc OpenAPI (Swagger UI)                |
| Build Tools       | Maven (backend), npm (frontend)               |

---

## 📁 Folder Structure

```
EcoQuest/
├── backend/                        # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/ecoquest/
│       ├── config/                 # Security & OpenAPI configuration
│       ├── controller/             # REST controllers (Auth, Quiz, Challenge...)
│       ├── dto/request|response/   # Request/response payload objects
│       ├── entity/                 # JPA entities (User, Quiz, Badge, ...)
│       ├── exception/              # Global exception handling
│       ├── repository/             # Spring Data JPA repositories
│       ├── security/               # JWT filter, utils, user details
│       ├── seeder/                 # Demo data seeder (admin/badges/rewards)
│       ├── service/ + impl/        # Business logic layer
│       └── util/                   # SecurityUtils helper
│       └── resources/application.yml
├── frontend/                       # React SPA
│   └── src/
│       ├── api/                    # Axios API modules per feature
│       ├── components/common/      # Navbar, Sidebar, DashboardLayout, etc.
│       ├── context/AuthContext.js  # Auth state & JWT session management
│       ├── pages/
│       │   ├── auth/               # Login, Register
│       │   ├── common/             # Home, Profile, Notifications, 404
│       │   ├── student/            # Student dashboard & features
│       │   ├── teacher/            # Teacher dashboard & features
│       │   └── admin/              # Admin dashboard & features
│       └── routes/PrivateRoute.js  # Role-based route protection
├── database/
│   ├── schema.sql                  # Full MySQL DDL schema
│   └── seed_data.sql               # Demo/sample data
└── docs/
    ├── README.md (this file's twin, project-level docs)
    ├── INSTALLATION_GUIDE.md
    ├── API_DOCUMENTATION.md
    ├── ER_DIAGRAM.md
    ├── UML_DIAGRAMS.md
    └── PPT_CONTENT.md
```

---

## ✨ Feature Modules

1. **Authentication Module** — JWT-based register/login, BCrypt password hashing, role-based access (ADMIN / TEACHER / STUDENT).
2. **Admin Dashboard** — Platform-wide stats, user management (activate/deactivate/delete), rewards catalog management, global leaderboard.
3. **Teacher Dashboard** — Create/manage quizzes & eco challenges, review student challenge submissions, manage classes (join codes), view class leaderboard.
4. **Student Dashboard** — Attempt quizzes, submit eco challenges, track points/level, view badges, redeem rewards.
5. **Quiz System** — Multi-question MCQ quizzes with per-question points, timed attempts, auto-grading, completion bonus.
6. **Eco Challenges** — Real-world action challenges (tree planting, zero-plastic week, etc.) with submission + teacher review workflow.
7. **Leaderboard** — Global and per-class rankings sorted by total points.
8. **Rewards System** — Points-based redemption catalog with live stock tracking.
9. **Achievement Badges** — Auto-awarded when a student crosses a points threshold (Bronze/Silver/Gold/Platinum).
10. **Notifications** — In-app notification feed for points earned, badges, level-ups, challenge review outcomes.

---

## 🚀 Quick Start

See [`docs/INSTALLATION_GUIDE.md`](docs/INSTALLATION_GUIDE.md) for full step-by-step setup in VS Code.

```bash
# 1. Create database & load schema + demo data
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_data.sql

# 2. Run backend (Spring Boot) - http://localhost:8080
cd backend
mvn spring-boot:run

# 3. Run frontend (React) - http://localhost:3000
cd frontend
npm install
npm start
```

**Demo Login (seeded automatically by the backend on first run):**
- Admin: `admin@ecoquest.com` / `Admin@123`

---

## 📚 Additional Documentation

- [Installation Guide](docs/INSTALLATION_GUIDE.md) — full setup incl. VS Code config
- [API Documentation](docs/API_DOCUMENTATION.md) — REST endpoint reference
- [ER Diagram](docs/ER_DIAGRAM.md) — entity relationship diagram (Mermaid)
- [UML Diagrams](docs/UML_DIAGRAMS.md) — class, use-case, sequence, activity diagrams
- [PPT Content](docs/PPT_CONTENT.md) — ready-to-use slide-by-slide content for SIH presentation

---

## 🔒 Security Notes

- Passwords are hashed with BCrypt; JWTs are signed with HMAC-SHA256 and expire after 24h.
- Role-based endpoint authorization enforced via Spring Security (`hasRole`/`hasAnyRole`) on `/api/admin/**`, `/api/teacher/**`, `/api/student/**`.
- CORS is restricted to `http://localhost:3000` by default (configurable in `application.yml`).

## 📄 License

This project is provided as an educational / hackathon reference implementation.
