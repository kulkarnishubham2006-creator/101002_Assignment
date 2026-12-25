CREATE DATABASE IF NOT EXISTS course_management;
USE course_management;

CREATE TABLE IF NOT EXISTS users (
    userId INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    phone VARCHAR(15),
    designation VARCHAR(100),
    role VARCHAR(50),
    status VARCHAR(20) DEFAULT 'Active'
);

CREATE TABLE IF NOT EXISTS courses (
    courseId INT PRIMARY KEY AUTO_INCREMENT,
    courseName VARCHAR(100),
    description TEXT,
    startDate DATE,
    endDate DATE,
    totalPlannedHours INT,
    status VARCHAR(20) DEFAULT 'Active'
);

CREATE TABLE IF NOT EXISTS modules (
    moduleId INT PRIMARY KEY AUTO_INCREMENT,
    courseId INT,
    moduleName VARCHAR(100),
    description TEXT,
    plannedHours INT,
    status VARCHAR(20) DEFAULT 'Active',
    FOREIGN KEY (courseId)
        REFERENCES courses(courseId)
);