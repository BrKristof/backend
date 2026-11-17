CREATE DATABASE if NOT EXISTS animal
    DEFAULT CHARACTER SET = 'utf8mb4';

USE animal

CREATE TABLE animals(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(30) NOT NULL UNIQUE,
    leiras VARCHAR(100) NOT NULL,
    ar INT NOT NULL DEFAULT 0,
    raktaron BOOLEAN DEFAULT TRUE NOT NULL,
    kep VARCHAR(100) DEFAULT NULL
);

INSERT INTO animals (nev, leiras, ar, raktaron, kep) VALUES
('Kutya', 'ez egy kutya', 20000, TRUE, 'kutya.jpg'),
('Macska', 'ez egy macska', 15000, FALSE, 'macska.jpg');
