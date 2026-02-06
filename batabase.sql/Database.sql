-- Create database
CREATE DATABASE IF NOT EXISTS login_app;

-- Use database
USE login_app;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert test user
-- Username: admin
-- Password: test123
INSERT INTO users (username, password) VALUES (
    'admin',
    '$2b$10$CwTycUXWue0Thq9StjUM0uJ8f9n9KkYy7sZ0vKZp6w7nX9H9U0GmK'
);
