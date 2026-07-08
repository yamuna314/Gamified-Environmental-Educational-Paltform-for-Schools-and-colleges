# EcoQuest — SIH Presentation Content (Slide-by-Slide)

Use this as the script/content source to build your PowerPoint deck (12–15 slides
recommended for SIH). Suggested palette: **Forest & Moss** — Primary `#1B8A4C`
(forest green), Secondary `#97BC62` (moss), Accent `#FFB703` (gold).

---

### Slide 1 — Title
- **EcoQuest**
- Gamified Environmental Education Platform for Schools and Colleges
- Team Name | Smart India Hackathon 2026 | Problem Statement ID: [fill in]
- Visual: leaf/globe icon motif, forest-green background

### Slide 2 — Problem Statement
- Environmental awareness in schools is largely theoretical — textbook-driven, low retention.
- No structured way to translate eco-awareness into real-world action.
- Lack of engagement tools (gamification) to sustain student interest over time.
- Teachers lack a simple platform to assign, track, and reward eco-friendly behavior.

### Slide 3 — Proposed Solution
- **EcoQuest**: a full-stack gamified LMS-style platform focused on environmental education.
- Students learn via quizzes, act via real-world eco challenges, and get rewarded via points, badges, and a redeemable rewards store.
- Teachers create content and verify real-world action; Admins oversee the whole ecosystem.

### Slide 4 — Key Features
- 🎮 Interactive Quiz Engine (auto-graded, timed, categorized)
- 🌱 Eco Challenges with photo-proof submission & teacher review
- 🏆 Global + Class Leaderboards
- 🎖️ Achievement Badges (Bronze → Platinum, auto-awarded)
- 🎁 Points-based Rewards Store
- 🔔 Real-time in-app notifications
- 🔐 Secure JWT-based authentication with role-based dashboards

### Slide 5 — Target Users
- **Students**: Learn, compete, earn, redeem.
- **Teachers**: Create quizzes/challenges, manage classes, review submissions.
- **Admins**: Oversee platform, manage users & rewards catalog, monitor engagement.

### Slide 6 — System Architecture
- 3-tier architecture: React SPA (Frontend) → Spring Boot REST API (Backend) → MySQL (Database)
- JWT-based stateless authentication between frontend and backend
- Role-based access control enforced at the API layer (Spring Security)
- RESTful API documented via Swagger/OpenAPI
- (Insert architecture diagram: Browser → React → Axios/HTTPS → Spring Boot Controllers → Service Layer → JPA/Hibernate → MySQL)

### Slide 7 — Technology Stack
- **Frontend:** React.js, React Router, React-Bootstrap, Bootstrap 5, Axios
- **Backend:** Spring Boot 3, Java 17, Spring Security, JWT (jjwt)
- **Database:** MySQL 8, Spring Data JPA / Hibernate
- **Tooling:** Maven, npm, Swagger/OpenAPI, VS Code

### Slide 8 — Database Design (ER Diagram)
- Insert the ER diagram from `docs/ER_DIAGRAM.md`
- Highlight: Users (role-based), Quizzes→Questions, Challenges→Submissions, Badges/Rewards join tables, Notifications

### Slide 9 — Gamification Engine (How Points Work)
- Quiz: points per correct answer + completion bonus (≥50% score)
- Eco Challenge: fixed point reward on teacher approval
- Points → Level (every 200 points = +1 level)
- Points thresholds auto-unlock badges: 100 / 500 / 1000 / 2500 → Bronze/Silver/Gold/Platinum
- Points can be redeemed in the Rewards Store for real/digital items

### Slide 10 — Module Walkthrough: Student Dashboard
- Screenshot placeholders: Dashboard stats, Quiz list & attempt flow, Challenge submission modal, Leaderboard, Badges, Rewards store

### Slide 11 — Module Walkthrough: Teacher Dashboard
- Screenshot placeholders: Create Quiz form (dynamic questions), Create Challenge form, Pending Submissions review queue, Class & Student management with join codes

### Slide 12 — Module Walkthrough: Admin Dashboard
- Screenshot placeholders: Platform stats, User management (activate/deactivate/delete), Rewards catalog CRUD, Global leaderboard

### Slide 13 — Security & Scalability
- BCrypt password hashing; JWT tokens signed with HMAC-SHA256, 24h expiry
- Stateless REST API → horizontally scalable backend
- Role-based endpoint protection (`/api/admin/**`, `/api/teacher/**`, `/api/student/**`)
- Layered architecture (Controller → Service → Repository) for maintainability
- Indexed database columns for leaderboard & notification queries at scale

### Slide 14 — Impact & Future Scope
- **Impact:** Measurable behavior change — real-world eco actions verified & rewarded, not just quiz scores.
- **Future Scope:**
  - Mobile app (React Native) version
  - AI-based chatbot for eco-tips
  - School-vs-school tournament mode & seasonal events
  - Integration with government eco-initiatives (e.g., tree-plantation drives) for verified impact tracking
  - Carbon footprint calculator per student/school

### Slide 15 — Thank You / Q&A
- Team details, GitHub repo link, contact info
- "Every point earned is a step toward a greener planet." 🌍

---

## Speaker Notes Tips
- Keep each slide to 3–5 bullet points max; expand verbally.
- Use live demo (or screen-recorded video) between Slides 10–12 for maximum impact during SIH judging.
- Emphasize the **teacher verification loop** for eco challenges — this is what differentiates EcoQuest from a plain quiz app: it ties gamification to *real* environmental action.
