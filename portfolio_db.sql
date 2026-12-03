-- Create database
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Users table (for admin access)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects table
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    category ENUM('web', 'mobile', 'design', 'other') DEFAULT 'web',
    tech_stack JSON,
    live_demo_url VARCHAR(500),
    github_url VARCHAR(500),
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    image_url VARCHAR(500),
    category VARCHAR(100),
    tags JSON,
    published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Certificates table
CREATE TABLE certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    issue_date DATE,
    certificate_url VARCHAR(500),
    image_url VARCHAR(500),
    credential_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills table
CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('frontend', 'backend', 'tools', 'other') NOT NULL,
    proficiency INT CHECK (proficiency >= 0 AND proficiency <= 100),
    icon_class VARCHAR(100),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(500),
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Visitor counter table
CREATE TABLE visitor_counter (
    id INT AUTO_INCREMENT PRIMARY KEY,
    visit_date DATE UNIQUE,
    visit_count INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Site settings table
CREATE TABLE site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert real skills
INSERT INTO skills (name, category, proficiency, icon_class, display_order) VALUES
('HTML/CSS', 'frontend', 95, 'fab fa-html5', 1),
('JavaScript', 'frontend', 90, 'fab fa-js-square', 2),
('React', 'frontend', 85, 'fab fa-react', 3),
('Bootstrap', 'frontend', 90, 'fab fa-bootstrap', 4),
('PHP', 'backend', 85, 'fab fa-php', 5),
('Node.js', 'backend', 80, 'fab fa-node-js', 6),
('MySQL', 'backend', 85, 'fas fa-database', 7),
('Git', 'tools', 90, 'fab fa-git-alt', 8),
('VS Code', 'tools', 95, 'fas fa-code', 9),
('Python', 'tools', 75, 'fab fa-python', 10);

-- Insert real projects
INSERT INTO projects (title, description, image_url, category, tech_stack, live_demo_url, github_url, featured) VALUES
('RDOMMS', 'Rural development organization monitoring and management system for tracking beneficiaries, projects, progress, and reports.', NULL, 'web', '["Web Application", "Monitoring", "Reporting"]', NULL, 'https://github.com/LutherMwinuka96/RDOMMS', TRUE),
('KIUT Review Detector', 'Full-stack KIUT system that classifies academic reviews as genuine or fake using a Python machine-learning service.', NULL, 'web', '["PHP", "Python / Flask", "NLP / scikit-learn"]', NULL, 'https://github.com/LutherMwinuka96/Detection-System', TRUE),
('Eventrix Campus', 'Campus event platform for publishing, registering, and tracking events through one unified dashboard.', NULL, 'web', '["Event Management", "Dashboard", "Web Application"]', NULL, 'https://github.com/LutherMwinuka96/Eventrix', TRUE),
('User Management Dashboard', 'Responsive user administration dashboard backed by a REST API and MySQL database.', NULL, 'web', '["React", "Node.js", "Express", "MySQL"]', NULL, 'https://github.com/LutherMwinuka96/User-Management-Full-Stack-App', FALSE),
('Modern E-Commerce Store', 'Responsive storefront concept with a searchable, filterable product catalog and shopping interactions.', NULL, 'web', '["HTML / CSS", "Bootstrap", "JavaScript"]', NULL, 'https://github.com/LutherMwinuka96/Modern-E-Commerce-Store', FALSE),
('React Task Manager', 'Task manager for organizing work with status and priority controls, search, and saved progress.', NULL, 'web', '["React", "Vite", "JavaScript", "LocalStorage"]', NULL, 'https://github.com/LutherMwinuka96/React-Task-Manager', FALSE),
('User Management REST API', 'JSON API for user records with MySQL persistence, input checks, and consistent response handling.', NULL, 'api', '["Node.js", "Express", "MySQL", "REST API"]', NULL, 'https://github.com/LutherMwinuka96/User-Management-REST-API', FALSE),
('FAQ Chatbot', 'Question-answer assistant that matches customer questions against an FAQ knowledge base.', NULL, 'learning', '["Python", "NLTK", "scikit-learn", "JavaScript"]', NULL, 'https://github.com/LutherMwinuka96/CodeAlpha_ChatbotForFAQs', FALSE);

-- Insert real blog posts
INSERT INTO blog_posts (title, excerpt, content, image_url, category, tags, published, published_at) VALUES
('Building Better Monitoring Systems for Development Projects', 'How structured data, progress tracking, and clear reporting can help organizations make better project decisions.', '<p>Monitoring systems are only useful when the data they collect is structured, consistent, and easy to act on. This article explores practical lessons from building RDOMMS for a rural development organization.</p>', NULL, 'Web Development', '["Web Development", "Monitoring", "Reporting"]', TRUE, '2026-08-28'),
('Using AI to Detect Fake Reviews', 'A practical look at how natural language processing can support more trustworthy review and feedback platforms.', '<p>Fake reviews erode trust in online platforms. This article covers how a full-stack system can use NLP and machine learning to classify reviews as genuine or fake.</p>', NULL, 'AI & Machine Learning', '["AI", "NLP", "Machine Learning"]', TRUE, '2026-08-20'),
('Making Campus Events Easier to Discover', 'Why a focused event platform can improve communication, registration, and participation across a campus community.', '<p>Campus events often suffer from fragmented announcements. A dedicated platform can centralize discovery, registration, and tracking in one place.</p>', NULL, 'Web Development', '["Web Development", "Events", "Campus"]', TRUE, '2026-08-12');

-- Insert real certificates
INSERT INTO certificates (title, issuer, issue_date, certificate_url, image_url, credential_id) VALUES
('A2 English for Developers (Beta)', 'FreeCodeCamp', '2024-01-01', NULL, 'certificates/A2English For Develop.png', NULL),
('Introduction to Critical Infrastructure Protection', 'OPSWAT Academy', '2024-01-01', NULL, 'certificates/introduction_to_cip.png', NULL),
('C++ Programming', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/C++Programming.pdf', NULL),
('Data Analyst', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/Data Analyst.pdf', NULL),
('Data Science Essentials with Python', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/DataScienceEssentialswithPython.pdf', NULL),
('Introduction to the Modern Database Systems', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/Modern Database System.pdf', NULL),
('Networking Basics Course', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/Networking.pdf', NULL),
('Networking Devices & Basic Configuration', 'Cisco Networking Academy', '2023-01-01', NULL, 'certificates/NetworkingDevicesandBasicConfigUpdate20260828-21-7o2dea.pdf', NULL),
('Python Essentials 1', 'Cisco Networking Academy', '2023-01-01', NULL, 'certificates/PythonCertificate.pdf', NULL),
('Cybercrime', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/Cybercrime.pdf', NULL),
('Gender Issues', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/gender issues cert.pdf', NULL),
('Project Management', 'FreeCodeCamp', '2023-01-01', NULL, 'certificates/project management.pdf', NULL),
('Generative AI for Beginners', 'Microsoft', '2024-01-01', NULL, 'certificates/Generative AI For Beginners.pdf', NULL);

-- Insert real site settings
INSERT INTO site_settings (setting_key, setting_value) VALUES
('site_title', 'Luther Mwinuka | IT Expert & Full Stack Developer'),
('site_description', 'Professional Portfolio of Luther Mwinuka - IT Expert & Full Stack Developer'),
('contact_email', 'mwinukajunior96@gmail.com'),
('phone_number', '+255 767 630 105'),
('location', 'Iringa, Tanzania'),
('github_url', 'https://github.com/LutherMwinuka96'),
('linkedin_url', 'https://www.linkedin.com/in/luther-mwinuka-565765304'),
('instagram_url', 'https://www.instagram.com/mr.lutherking_');

-- Create indexes for better performance
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_blog_published ON blog_posts(published, published_at);
CREATE INDEX idx_skills_category ON skills(category);
CREATE INDEX idx_contact_created ON contact_messages(created_at);
CREATE INDEX idx_visitor_date ON visitor_counter(visit_date);
