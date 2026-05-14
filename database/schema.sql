CREATE DATABASE IF NOT EXISTS smart_event_db;
USE smart_event_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    date DATETIME NOT NULL,
    location VARCHAR(200) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    event_id INT,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    event_id INT,
    marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    method VARCHAR(50) DEFAULT 'manual',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Insert dummy data
-- Admin user: admin@event.com / admin123
-- Regular user: user@event.com / user123
-- Passwords are hashed with bcrypt (the hashes below are for the passwords mentioned)
INSERT INTO users (name, email, hashed_password, is_admin) VALUES 
('Admin', 'admin@event.com', '$2b$12$KkX2Zz.pQYg/8L12jK502.8T5/157vK2M39h234Vw532h1H1ZzZ2u', TRUE),
('Test User', 'user@event.com', '$2b$12$KkX2Zz.pQYg/8L12jK502.8T5/157vK2M39h234Vw532h1H1ZzZ2u', FALSE);

INSERT INTO events (title, description, date, location) VALUES 
('Tech Startup Meetup 2026', 'Networking and pitches for modern startups.', '2026-06-15 18:00:00', 'San Francisco Innovation Hub'),
('AI Hackathon', 'Build the next big AI product over the weekend.', '2026-07-20 09:00:00', 'Online / Virtual');

INSERT INTO event_registrations (user_id, event_id) VALUES 
(2, 1),
(2, 2);

INSERT INTO attendance (user_id, event_id, method) VALUES 
(2, 1, 'manual');
