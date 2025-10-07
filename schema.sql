-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT NOT NULL AUTO_INCREMENT,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_email (email)
);

-- Notes table
CREATE TABLE IF NOT EXISTS notes (
  id INT NOT NULL AUTO_INCREMENT,
  subject VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_subject (subject)
);

-- Optional seed data
INSERT INTO courses (title, description) VALUES
('HTML Basics', 'Learn the building blocks of the web: tags, elements, structure.'),
('CSS Basics', 'Style your pages with selectors, box model, and layout.'),
('JavaScript Basics', 'Add interactivity with variables, functions, and DOM.');

-- Optional seed notes
INSERT INTO notes (subject, title, content) VALUES
('html', 'HTML Intro', 'HTML defines the structure of web pages using elements.'),
('css', 'CSS Selectors', 'CSS selectors target elements to apply styles.'),
('javascript', 'JS Basics', 'JavaScript adds interactivity and logic to web pages.');