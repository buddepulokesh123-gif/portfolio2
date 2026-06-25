-- ============================================
-- Portfolio Pro - Database Setup
-- ============================================

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Drop existing tables to clear sample data
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS experience;

-- Projects table
CREATE TABLE projects (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255)  NOT NULL,
    description TEXT          NOT NULL,
    technology  VARCHAR(500)  NOT NULL,
    category    VARCHAR(100)  DEFAULT 'Web',
    live_url    VARCHAR(500)  DEFAULT '',
    github_url  VARCHAR(500)  DEFAULT '',
    status      VARCHAR(50)   DEFAULT 'Completed',
    created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- Experience table
CREATE TABLE experience (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    company     VARCHAR(255)  NOT NULL,
    role        VARCHAR(255)  NOT NULL,
    duration    VARCHAR(100)  NOT NULL,
    description TEXT          NOT NULL,
    sort_order  INT           DEFAULT 0
);

-- Messages table (contact form)
CREATE TABLE IF NOT EXISTS messages (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255)  NOT NULL,
    email       VARCHAR(255)  NOT NULL,
    subject     VARCHAR(255)  DEFAULT '',
    message     TEXT          NOT NULL,
    received_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ============ LOKESH'S DATA ============

INSERT INTO projects (title, description, technology, category, live_url, github_url, status) VALUES
(
  'Career Assessment Tool',
  'An interactive platform that assists students in exploring and choosing suitable career paths by analyzing their aptitude, skills, and interests. Built as a key project showcased and developed for the Smart India Hackathon.',
  'Java, Spring Boot, MySQL, JPA, Hibernate, HTML, CSS, JavaScript',
  'Full Stack',
  'https://buddepulokesh123-gif.github.io/career-path/',
  'https://github.com/buddepulokesh123-gif/career-path',
  'Completed'
),
(
  'Student Assessment Tool',
  'A web application designed to evaluate and analyze students\' academic performance, skills, and progress. Provides detailed reports and assessments to help instructors and students track learning outcomes.',
  'Java, Spring Boot, MySQL, JDBC, HTML, CSS, JavaScript',
  'Full Stack',
  'https://buddepulokesh123-gif.github.io/career-path/',
  'https://github.com/buddepulokesh123-gif',
  'Completed'
);

INSERT INTO experience (company, role, duration, description, sort_order) VALUES
(
  'Smart India Hackathon (SIH)',
  'Participant & Team Developer',
  '2025',
  'Participated in the Smart India Hackathon conducted at KL University. Co-developed the Career Assessment Tool, solving key challenges in student career path mapping, and presented the working prototype to judges.',
  1
),
(
  'Hackathons & Coding Contests',
  'Java Full Stack Developer / Participant',
  '2024 – Present',
  'Actively participated in multiple college and external hackathons. Focused on rapid prototyping, developing robust backend APIs in Java/Spring Boot, and integrating front-end interfaces under high-pressure environments.',
  2
),
(
  'KL University',
  'B.Tech CSE Student (3rd Year)',
  '2023 – Present',
  'Pursuing a Bachelor of Technology in Computer Science and Engineering. Specializing in Java Full Stack development, database systems (MySQL), data structures, and algorithms. Actively engaged in campus technical events.',
  3
);

