-- ============================================================
-- EcoQuest - Gamified Environmental Education Platform
-- Database Schema Script (MySQL 8.0+)
-- ============================================================

CREATE DATABASE IF NOT EXISTS ecoquest_db
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE ecoquest_db;

-- ------------------------------------------------------------
-- Table: users
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN','TEACHER','STUDENT') NOT NULL,
    institution_name VARCHAR(150),
    grade_or_class VARCHAR(50),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    total_points INT NOT NULL DEFAULT 0,
    level INT NOT NULL DEFAULT 1,
    avatar_url VARCHAR(255),
    teacher_id BIGINT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME,
    CONSTRAINT fk_user_teacher FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: school_classes
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS school_classes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    class_name VARCHAR(100) NOT NULL,
    class_code VARCHAR(20) UNIQUE,
    teacher_id BIGINT NOT NULL,
    created_at DATETIME NOT NULL,
    CONSTRAINT fk_class_teacher FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: quizzes
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS quizzes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(1000),
    category VARCHAR(50),
    difficulty VARCHAR(20),
    time_limit_minutes INT NOT NULL DEFAULT 10,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    created_by BIGINT,
    created_at DATETIME NOT NULL,
    CONSTRAINT fk_quiz_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: questions
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS questions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    quiz_id BIGINT NOT NULL,
    question_text VARCHAR(500) NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option CHAR(1) NOT NULL,
    points INT NOT NULL DEFAULT 10,
    CONSTRAINT fk_question_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: quiz_attempts
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    quiz_id BIGINT NOT NULL,
    total_questions INT NOT NULL,
    correct_answers INT NOT NULL,
    score_points INT NOT NULL,
    percentage DOUBLE NOT NULL,
    attempted_at DATETIME NOT NULL,
    CONSTRAINT fk_attempt_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_attempt_quiz FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: eco_challenges
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS eco_challenges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(2000) NOT NULL,
    category VARCHAR(50),
    points_reward INT NOT NULL DEFAULT 50,
    start_date DATE,
    end_date DATE,
    created_by BIGINT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL,
    CONSTRAINT fk_challenge_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: challenge_submissions
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS challenge_submissions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    challenge_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    submission_text VARCHAR(2000),
    proof_image_url VARCHAR(255),
    status ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
    reviewer_comment VARCHAR(500),
    submitted_at DATETIME NOT NULL,
    reviewed_at DATETIME,
    CONSTRAINT fk_submission_challenge FOREIGN KEY (challenge_id) REFERENCES eco_challenges(id) ON DELETE CASCADE,
    CONSTRAINT fk_submission_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uq_challenge_user (challenge_id, user_id)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: badges
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS badges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    icon_url VARCHAR(255),
    points_required INT NOT NULL,
    tier VARCHAR(20)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: user_badges
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_badges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    badge_id BIGINT NOT NULL,
    earned_at DATETIME NOT NULL,
    CONSTRAINT fk_userbadge_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_userbadge_badge FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE,
    UNIQUE KEY uq_user_badge (user_id, badge_id)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: rewards
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS rewards (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description VARCHAR(500),
    points_cost INT NOT NULL,
    image_url VARCHAR(255),
    stock_available INT NOT NULL DEFAULT 100,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: user_rewards
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_rewards (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    reward_id BIGINT NOT NULL,
    redemption_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    redeemed_at DATETIME NOT NULL,
    CONSTRAINT fk_userreward_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_userreward_reward FOREIGN KEY (reward_id) REFERENCES rewards(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: notifications
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message VARCHAR(500) NOT NULL,
    type VARCHAR(30),
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL,
    CONSTRAINT fk_notification_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Indexes for performance
-- ------------------------------------------------------------
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_points ON users(total_points DESC);
CREATE INDEX idx_quiz_published ON quizzes(is_published);
CREATE INDEX idx_challenge_active ON eco_challenges(is_active);
CREATE INDEX idx_submission_status ON challenge_submissions(status);
CREATE INDEX idx_notification_user_read ON notifications(user_id, is_read);
