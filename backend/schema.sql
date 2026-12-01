CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    activation_hash CHAR(64),
    activation_expires DATETIME
);

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    color CHAR(7) NOT NULL,
    UNIQUE(id, user_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('pending','progress','done') NOT NULL,
    priority ENUM('low','medium','high') NOT NULL,
    due_date DATE NULL,
    FOREIGN KEY(category_id, user_id)
        REFERENCES categories(id, user_id)
        ON DELETE RESTRICT,
    FOREIGN KEY(user_id) REFERENCES users(id)
        ON DELETE CASCADE
);