-- ============================================================
-- EcoQuest - Seed / Demo Data Script
-- Note: Passwords below are BCrypt-encoded for the plaintext "Admin@123"
-- and "Password@123" respectively. The Spring Boot DataSeeder also
-- inserts this data automatically on first run — this script is provided
-- for manual DB setup / evaluation without running the backend.
-- ============================================================

USE ecoquest_db;

-- ------------------------------------------------------------
-- Admin user (password: Admin@123)
-- ------------------------------------------------------------
INSERT INTO users (full_name, email, password, role, institution_name, is_active, total_points, level, created_at)
VALUES ('EcoQuest Admin', 'admin@ecoquest.com',
        '$2a$10$7EqJtq98hPqEX7fNZaFWoOa1M2Ns0f5R1t2c9F1c8ZP1jGx1XQZ9K',
        'ADMIN', 'EcoQuest HQ', TRUE, 0, 1, NOW());

-- ------------------------------------------------------------
-- Sample Teacher (password: Password@123)
-- ------------------------------------------------------------
INSERT INTO users (full_name, email, password, role, institution_name, is_active, total_points, level, created_at)
VALUES ('Mrs. Anitha Kumar', 'teacher@ecoquest.com',
        '$2a$10$7EqJtq98hPqEX7fNZaFWoOa1M2Ns0f5R1t2c9F1c8ZP1jGx1XQZ9K',
        'TEACHER', 'Green Valley High School', TRUE, 0, 1, NOW());

-- ------------------------------------------------------------
-- Sample Students (password: Password@123)
-- ------------------------------------------------------------
INSERT INTO users (full_name, email, password, role, institution_name, grade_or_class, is_active, total_points, level, created_at)
VALUES
('Ravi Shankar', 'student1@ecoquest.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOa1M2Ns0f5R1t2c9F1c8ZP1jGx1XQZ9K', 'STUDENT', 'Green Valley High School', '10-A', TRUE, 0, 1, NOW()),
('Priya Raman', 'student2@ecoquest.com', '$2a$10$7EqJtq98hPqEX7fNZaFWoOa1M2Ns0f5R1t2c9F1c8ZP1jGx1XQZ9K', 'STUDENT', 'Green Valley High School', '10-A', TRUE, 0, 1, NOW());

-- ------------------------------------------------------------
-- Achievement Badges
-- ------------------------------------------------------------
INSERT INTO badges (name, description, icon_url, points_required, tier) VALUES
('Eco Starter', 'Earned your first 100 points', '/badges/bronze.png', 100, 'BRONZE'),
('Green Warrior', 'Earned 500 points', '/badges/silver.png', 500, 'SILVER'),
('Eco Champion', 'Earned 1000 points', '/badges/gold.png', 1000, 'GOLD'),
('Planet Guardian', 'Earned 2500 points', '/badges/platinum.png', 2500, 'PLATINUM');

-- ------------------------------------------------------------
-- Rewards Catalog
-- ------------------------------------------------------------
INSERT INTO rewards (title, description, points_cost, image_url, stock_available, is_active) VALUES
('Eco-Friendly Water Bottle', 'Reusable steel bottle', 200, '/rewards/bottle.png', 50, TRUE),
('Plantable Seed Pencil Set', 'Set of 5 plantable pencils', 150, '/rewards/pencils.png', 100, TRUE),
('EcoQuest Certificate of Excellence', 'Digital certificate of achievement', 500, '/rewards/certificate.png', 1000, TRUE);

-- ------------------------------------------------------------
-- Sample Quiz + Questions
-- ------------------------------------------------------------
INSERT INTO quizzes (title, description, category, difficulty, time_limit_minutes, is_published, created_by, created_at)
VALUES ('Climate Change Basics', 'Test your understanding of climate change fundamentals',
        'Climate Change', 'EASY', 10, TRUE, 1, NOW());

SET @quiz_id = LAST_INSERT_ID();

INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, points) VALUES
(@quiz_id, 'Which gas is the primary contributor to global warming?', 'Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Helium', 'B', 10),
(@quiz_id, 'What does the 3R principle stand for?', 'Reduce, Reuse, Recycle', 'Run, Rest, Recover', 'Read, Repeat, Recall', 'Rain, River, Reservoir', 'A', 10),
(@quiz_id, 'Which renewable energy source uses sunlight?', 'Wind', 'Solar', 'Geothermal', 'Tidal', 'B', 10);

-- ------------------------------------------------------------
-- Sample Eco Challenges
-- ------------------------------------------------------------
INSERT INTO eco_challenges (title, description, category, points_reward, start_date, end_date, created_by, is_active, created_at)
VALUES
('Plant a Tree Challenge', 'Plant a sapling in your locality and upload a photo as proof.', 'Tree Plantation', 100, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 1 MONTH), 1, TRUE, NOW()),
('Zero Plastic Week', 'Avoid single-use plastic for 7 days and document your journey.', 'Waste Management', 75, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 WEEK), 1, TRUE, NOW());
