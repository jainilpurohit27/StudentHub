-- =====================================================================
--  StudentHub  ·  TechNova Innovations  ·  Database schema + sample data
--  Target: MySQL 8.0.16+ / MariaDB 10.4+   (import in phpMyAdmin, MySQL
--  Workbench, or:  mysql -u root -p < studenthub.sql)
--
--  Tables mirror the StudentHub backend API.  Sample data at the bottom
--  is for demos only — delete the "SAMPLE DATA" block for production.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS studenthub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE studenthub;

-- ---------------------------------------------------------------------
--  1. USERS  (students, mentors, freshers and admins in one table)
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  role          VARCHAR(10)  NOT NULL CHECK (role IN ('student','mentor','fresher','admin')),
  name          VARCHAR(80)  NOT NULL DEFAULT '',
  email         VARCHAR(120) UNIQUE,
  mobile        VARCHAR(15)  UNIQUE,
  password_hash VARCHAR(255) NULL,                 -- admins only (scrypt); others sign in by OTP
  profile       JSON         NULL,                 -- role specific fields: city, school, subjects, goals ...
  status        VARCHAR(10)  NOT NULL DEFAULT 'active'  CHECK (status IN ('active','blocked')),
  verified      VARCHAR(10)  NOT NULL DEFAULT 'pending' CHECK (verified IN ('pending','submitted','verified','rejected')),
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE INDEX idx_users_role   ON users (role, status);

-- One-time passwords (store only a hash of the code, never the code itself)
CREATE TABLE otps (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  contact    VARCHAR(160) NOT NULL,               -- "mobile|email"
  code_hash  CHAR(64)     NOT NULL,
  expires_at BIGINT       NOT NULL,               -- epoch milliseconds
  attempts   INT          NOT NULL DEFAULT 0,
  used       TINYINT(1)   NOT NULL DEFAULT 0,
  created_at BIGINT       NOT NULL
) ENGINE=InnoDB;
CREATE INDEX idx_otps_contact ON otps (contact);

-- ---------------------------------------------------------------------
--  2. PLANS, COUPONS, SUBSCRIPTIONS, PAYMENTS
-- ---------------------------------------------------------------------
CREATE TABLE plans (
  name   VARCHAR(30) PRIMARY KEY,
  price  INT NOT NULL CHECK (price >= 0),         -- in INR
  months INT NOT NULL CHECK (months > 0)
) ENGINE=InnoDB;

CREATE TABLE coupons (
  code    VARCHAR(20) PRIMARY KEY,
  percent INT NOT NULL CHECK (percent BETWEEN 1 AND 90),
  active  TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE subscriptions (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT         NOT NULL,
  plan       VARCHAR(30) NOT NULL,
  amount     INT         NOT NULL,                -- amount actually charged (after coupon)
  coupon     VARCHAR(20) NULL,
  order_ref  VARCHAR(80) NOT NULL UNIQUE,         -- id shared with the payment gateway
  status     VARCHAR(10) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','refunded')),
  created_at DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  paid_at    DATETIME    NULL,
  expires_at DATETIME    NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (plan)    REFERENCES plans(name)
) ENGINE=InnoDB;
CREATE INDEX idx_subs_user   ON subscriptions (user_id, status, expires_at);

-- ---------------------------------------------------------------------
--  3. MENTOR TEACHING: classes, bookings, resources, doubts
-- ---------------------------------------------------------------------
CREATE TABLE classes (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  mentor_id  INT          NOT NULL,
  subject    VARCHAR(60)  NOT NULL,
  topic      VARCHAR(120) NOT NULL,
  starts_at  DATETIME     NOT NULL,
  fee        INT          NOT NULL DEFAULT 400 CHECK (fee BETWEEN 0 AND 100000),
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE INDEX idx_classes_start ON classes (starts_at);

CREATE TABLE bookings (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  class_id   INT NOT NULL,
  student_id INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (class_id, student_id),                  -- a student can join a class once
  FOREIGN KEY (class_id)   REFERENCES classes(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(id)   ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE resources (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  mentor_id  INT          NOT NULL,
  title      VARCHAR(120) NOT NULL,
  subject    VARCHAR(60)  NOT NULL,
  type       VARCHAR(20)  NOT NULL,               -- Notes / Question paper / Worksheet / Video link
  url        VARCHAR(500) NULL,
  status     VARCHAR(10)  NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE INDEX idx_resources_status ON resources (status);

CREATE TABLE doubts (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  student_id  INT          NOT NULL,
  subject     VARCHAR(60)  NOT NULL,
  question    VARCHAR(1000) NOT NULL,
  answer      TEXT         NULL,
  mentor_id   INT          NULL,
  answered_at DATETIME     NULL,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (mentor_id)  REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
--  4. FRESHER CAREER TOOLS: jobs, applications, resume checks, interviews
-- ---------------------------------------------------------------------
CREATE TABLE jobs (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  title    VARCHAR(120) NOT NULL,
  company  VARCHAR(120) NOT NULL,
  kind     VARCHAR(12)  NOT NULL CHECK (kind IN ('Job','Internship')),
  location VARCHAR(80)  NOT NULL,
  pay      VARCHAR(60)  NOT NULL,
  active   TINYINT(1)   NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE applications (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  job_id     INT NOT NULL,
  status     VARCHAR(10) NOT NULL CHECK (status IN ('saved','applied')),
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, job_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (job_id)  REFERENCES jobs(id)  ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE resume_checks (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  target_role VARCHAR(40) NOT NULL,
  score       INT NOT NULL CHECK (score BETWEEN 0 AND 100),
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE interviews (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  track      VARCHAR(40) NOT NULL,
  answers    JSON NULL,
  feedback   JSON NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
--  5. ADMIN: reports, announcements, audit trail
-- ---------------------------------------------------------------------
CREATE TABLE reports (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  reporter_id INT NULL,
  text        VARCHAR(500) NOT NULL,
  status      VARCHAR(10)  NOT NULL DEFAULT 'open' CHECK (status IN ('open','removed','dismissed')),
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE announcements (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  text       VARCHAR(500) NOT NULL,
  audience   VARCHAR(10)  NOT NULL CHECK (audience IN ('everyone','student','mentor','fresher')),
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE audit_log (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  actor      VARCHAR(120) NOT NULL,
  action     VARCHAR(300) NOT NULL,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
--  6. REPORTING VIEWS (what the admin dashboard shows)
-- ---------------------------------------------------------------------
CREATE VIEW v_users_by_role AS
  SELECT role, COUNT(*) AS total FROM users WHERE role <> 'admin' GROUP BY role;

CREATE VIEW v_revenue_by_plan AS
  SELECT plan, COUNT(*) AS subscriptions, SUM(amount) AS revenue_inr
  FROM subscriptions WHERE status = 'paid' GROUP BY plan;

CREATE VIEW v_mentor_earnings AS
  SELECT c.mentor_id, u.name AS mentor, COUNT(*) AS sessions, SUM(c.fee) AS gross_inr,
         ROUND(SUM(c.fee) * 0.85) AS net_inr            -- 15% platform commission
  FROM bookings b JOIN classes c ON c.id = b.class_id JOIN users u ON u.id = c.mentor_id
  GROUP BY c.mentor_id, u.name;

-- =====================================================================
--  REQUIRED STARTING DATA (keep in production)
-- =====================================================================
INSERT INTO plans (name, price, months) VALUES
  ('1 Month', 199, 1), ('3 Months', 499, 3), ('6 Months', 899, 6), ('1 Year', 1599, 12);

-- Demo admin:  admin@technova.in  /  Admin@123   (CHANGE THIS PASSWORD before going live)
INSERT INTO users (id, role, name, email, password_hash, profile, verified) VALUES
  (1, 'admin', 'Platform Admin', 'admin@technova.in',
   'scrypt$cae95a4f7d57bd24174e57e41bc2f2eb$6e8ec3e496538efb42a5048e01450d70d3c89b1f8a845e28b7d2b51229f9e24680690a7d3bd94e93f7d4f7a84d0f45243a4f6dd6b02ad51552a501e366edf4a3',
   '{}', 'verified');

-- =====================================================================
--  SAMPLE DATA  (demo only — delete this whole block for production)
-- =====================================================================
INSERT INTO coupons (code, percent, active) VALUES ('WELCOME20', 20, 1), ('EXAM50', 50, 0);

INSERT INTO jobs (title, company, kind, location, pay) VALUES
  ('Junior Web Developer',          'BrightApps Pvt Ltd', 'Job',        'Pune · Hybrid',       '₹3.6 – 4.8 LPA'),
  ('Data Analyst Intern',           'InsightWorks',       'Internship', 'Remote',              '₹15,000 / month'),
  ('Graduate Trainee – Operations', 'Nova Logistics',     'Job',        'Mumbai',              '₹3.0 – 3.8 LPA'),
  ('Digital Marketing Intern',      'GrowthLoop',         'Internship', 'Remote',              '₹10,000 / month'),
  ('Customer Success Associate',    'CloudDesk',          'Job',        'Bengaluru · On-site', '₹3.2 – 4.2 LPA');

INSERT INTO users (id, role, name, email, mobile, profile, status, verified, created_at) VALUES
  (2,  'student', 'Aarav Mehta',  'aarav@example.com',  '9000000002', '{"city":"Pune","school":"City High School","standard":"10th","stream":"Science"}', 'active',  'verified',  '2026-11-01 10:00:00'),
  (3,  'student', 'Diya Rao',     'diya@example.com',   '9000000003', '{"city":"Hyderabad","school":"Green Valley","standard":"10th"}',                  'active',  'verified',  '2026-11-03 11:30:00'),
  (4,  'student', 'Kabir Singh',  'kabir@example.com',  '9000000004', '{"city":"Delhi","school":"Modern Public School","standard":"9th"}',                'active',  'verified',  '2026-11-05 09:15:00'),
  (5,  'student', 'Neha Verma',   'neha@example.com',   '9000000005', '{"city":"Jaipur","school":"Sunrise Academy","standard":"12th","stream":"Commerce"}','blocked', 'verified',  '2026-11-06 16:00:00'),
  (6,  'mentor',  'Meera Nair',   'meera@example.com',  '9000000006', '{"city":"Kochi","occupation":"Teacher","subjects":"Mathematics, Physics","standards":"9th-12th","availability":"Weekdays","time":"6-8 PM"}', 'active', 'verified',  '2026-10-20 08:00:00'),
  (7,  'mentor',  'Rohan Patil',  'rohan@example.com',  '9000000007', '{"city":"Pune","occupation":"Lecturer","subjects":"Chemistry","standards":"11th-12th","availability":"Weekends","time":"10 AM-1 PM"}',       'active', 'submitted', '2026-10-25 12:00:00'),
  (8,  'mentor',  'Sana Khan',    'sana@example.com',   '9000000008', '{"city":"Mumbai","occupation":"Tutor","subjects":"English, History","standards":"8th-10th","availability":"Weekdays","time":"4-6 PM"}',    'active', 'pending',   '2026-11-02 14:00:00'),
  (9,  'fresher', 'Priya Sharma', 'priya@example.com',  '9000000009', '{"city":"Pune","education":"B.Sc Computer Science","university":"Pune University","goals":["Software / IT","Data"]}',            'active', 'verified',  '2026-11-08 10:20:00'),
  (10, 'fresher', 'Arjun Das',    'arjun@example.com',  '9000000010', '{"city":"Kolkata","education":"B.Com","university":"Calcutta University","goals":["Business / HR"]}',                          'active', 'verified',  '2026-11-09 13:45:00'),
  (11, 'fresher', 'Imran Ali',    'imran@example.com',  '9000000011', '{"city":"Bengaluru","education":"B.Tech","university":"VTU","goals":["Software / IT"]}',                                       'active', 'verified',  '2026-11-12 17:10:00');

INSERT INTO subscriptions (user_id, plan, amount, coupon, order_ref, status, created_at, paid_at, expires_at) VALUES
  (2,  '3 Months', 499,  NULL,        'order_demo_1001', 'paid',   '2026-11-28 10:00:00', '2026-11-28 10:02:00', '2027-02-28 10:02:00'),
  (9,  '1 Year',   1599, NULL,        'order_demo_1002', 'paid',   '2026-11-26 09:00:00', '2026-11-26 09:03:00', '2027-11-26 09:03:00'),
  (3,  '1 Month',  199,  NULL,        'order_demo_1003', 'paid',   '2026-11-24 15:00:00', '2026-11-24 15:01:00', '2026-12-24 15:01:00'),
  (10, '6 Months', 719,  'WELCOME20', 'order_demo_1004', 'paid',   '2026-11-20 12:00:00', '2026-11-20 12:02:00', '2027-05-20 12:02:00'),
  (4,  '1 Month',  199,  NULL,        'order_demo_1005', 'failed', '2026-11-18 18:00:00', NULL, NULL),
  (11, '3 Months', 499,  NULL,        'order_demo_1006', 'paid',   '2026-11-15 11:00:00', '2026-11-15 11:01:00', '2027-02-15 11:01:00');

INSERT INTO classes (id, mentor_id, subject, topic, starts_at, fee) VALUES
  (1, 6, 'Mathematics', 'Quadratic equations',  '2026-12-10 18:00:00', 500),
  (2, 6, 'Mathematics', 'Trigonometry basics',  '2026-12-11 17:30:00', 500),
  (3, 6, 'Physics',     'Newton''s laws',       '2026-12-12 18:00:00', 450);

INSERT INTO bookings (class_id, student_id) VALUES (1, 2), (1, 3), (2, 2);

INSERT INTO resources (mentor_id, title, subject, type, status) VALUES
  (6, 'Algebra revision notes', 'Mathematics', 'Notes',          'approved'),
  (6, 'Sample paper 2025',      'Mathematics', 'Question paper', 'pending'),
  (7, 'Chemistry formula sheet','Chemistry',   'Notes',          'pending');

INSERT INTO doubts (student_id, subject, question, answer, mentor_id, answered_at) VALUES
  (2, 'Mathematics', 'How do I find the roots when the discriminant is negative?', NULL, NULL, NULL),
  (3, 'Mathematics', 'Why does sin²θ + cos²θ always equal 1?', NULL, NULL, NULL),
  (4, 'Mathematics', 'Difference between mean and median with an example?',
      'Mean is the average; median is the middle value. For 1, 2, 9: mean = 4, median = 2.', 6, '2026-11-20 19:00:00');

INSERT INTO applications (user_id, job_id, status) VALUES (9, 1, 'applied'), (9, 2, 'saved'), (11, 1, 'saved');
INSERT INTO resume_checks (user_id, target_role, score) VALUES (9, 'Software / IT', 82), (10, 'Business / HR', 64);

INSERT INTO reports (reporter_id, text) VALUES
  (2, 'Spam link ("buy answers here") in the Maths forum thread'),
  (3, 'Rude reply in a Physics doubt thread');

INSERT INTO announcements (text, audience) VALUES ('Welcome to StudentHub! Notes and AI quiz are free for your first month.', 'everyone');
INSERT INTO audit_log (actor, action) VALUES ('system', 'Database created with sample data');

-- =====================================================================
--  USEFUL QUERIES
-- =====================================================================
-- Active paid subscribers:
--   SELECT u.name, s.plan, s.expires_at FROM subscriptions s JOIN users u ON u.id = s.user_id
--   WHERE s.status = 'paid' AND s.expires_at > NOW();
-- Mentors waiting for verification:
--   SELECT id, name, email, verified FROM users WHERE role = 'mentor' AND verified IN ('pending','submitted');
-- Dashboard numbers:
--   SELECT * FROM v_users_by_role;   SELECT * FROM v_revenue_by_plan;   SELECT * FROM v_mentor_earnings;
