-- HAZE Institute of Computer Education — Database Schema (MySQL & SQLite compatible)
-- Fixes missing/empty tables on haze.supavsolutions.com

CREATE TABLE IF NOT EXISTS abouts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  since_year VARCHAR(10) DEFAULT '2015',
  reg_no VARCHAR(60) DEFAULT 'GBN/03289/2019-2020',
  udyam_no VARCHAR(60) DEFAULT 'UDYAM-UP-28-0021422'
);

CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_name VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL,
  course_duration VARCHAR(50) NOT NULL,
  max_fees INTEGER NOT NULL,
  offer_fees INTEGER NOT NULL,
  description TEXT NOT NULL,
  is_active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(200) NOT NULL,
  summary TEXT NOT NULL,
  published_label VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS upcoming_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_title VARCHAR(200) NOT NULL,
  event_schedule VARCHAR(120) NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS our_students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name VARCHAR(120) NOT NULL,
  course_name VARCHAR(160) NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS certificates (
  cert_id VARCHAR(40) PRIMARY KEY,
  student_name VARCHAR(120) NOT NULL,
  course_name VARCHAR(180) NOT NULL,
  grade VARCHAR(10) NOT NULL,
  issued_date VARCHAR(40) NOT NULL,
  status VARCHAR(40) DEFAULT 'Verified Authentic'
);

CREATE TABLE IF NOT EXISTS students (
  roll_no VARCHAR(40) PRIMARY KEY,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  batch_name VARCHAR(120) NOT NULL,
  attendance_pct INTEGER NOT NULL,
  fee_paid INTEGER NOT NULL,
  fee_due INTEGER NOT NULL,
  next_module VARCHAR(160) NOT NULL,
  quiz_score VARCHAR(40) NOT NULL
);

CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL,
  course_name VARCHAR(200) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) DEFAULT '',
  phone VARCHAR(30) NOT NULL,
  payment_plan VARCHAR(30) DEFAULT 'full',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
