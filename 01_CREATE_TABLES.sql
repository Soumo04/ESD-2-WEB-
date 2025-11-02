-- ============================================================================
-- Part B – SQL Implementation
-- University Course Management System - Table Creation
-- ============================================================================

-- Drop existing tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS Enrollment;
DROP TABLE IF EXISTS Course;
DROP TABLE IF EXISTS Student;
DROP TABLE IF EXISTS Instructor;
DROP TABLE IF EXISTS Department;

-- ============================================================================
-- Table 1: DEPARTMENT
-- ============================================================================
CREATE TABLE Department (
    Dept_ID VARCHAR(10) PRIMARY KEY,
    Dept_Name VARCHAR(100) NOT NULL UNIQUE,
    HOD_Name VARCHAR(100) NOT NULL,
    CONSTRAINT chk_dept_id CHECK (Dept_ID <> ''),
    CONSTRAINT chk_dept_name CHECK (Dept_Name <> ''),
    CONSTRAINT chk_hod_name CHECK (HOD_Name <> '')
);

-- ============================================================================
-- Table 2: INSTRUCTOR
-- ============================================================================
CREATE TABLE Instructor (
    Instructor_ID VARCHAR(10) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Dept_ID VARCHAR(10) NOT NULL,
    CONSTRAINT chk_instructor_id CHECK (Instructor_ID <> ''),
    CONSTRAINT chk_instructor_name CHECK (Name <> ''),
    CONSTRAINT chk_instructor_email CHECK (Email LIKE '%@%'),
    CONSTRAINT fk_instructor_dept FOREIGN KEY (Dept_ID) 
        REFERENCES Department(Dept_ID)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- ============================================================================
-- Table 3: STUDENT
-- ============================================================================
CREATE TABLE Student (
    Student_ID VARCHAR(10) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Dept_ID VARCHAR(10) NOT NULL,
    Year INT NOT NULL,
    CONSTRAINT chk_student_id CHECK (Student_ID <> ''),
    CONSTRAINT chk_student_name CHECK (Name <> ''),
    CONSTRAINT chk_student_email CHECK (Email LIKE '%@%'),
    CONSTRAINT chk_student_year CHECK (Year BETWEEN 1 AND 4),
    CONSTRAINT fk_student_dept FOREIGN KEY (Dept_ID) 
        REFERENCES Department(Dept_ID)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- ============================================================================
-- Table 4: COURSE
-- ============================================================================
CREATE TABLE Course (
    Course_ID VARCHAR(10) PRIMARY KEY,
    Title VARCHAR(150) NOT NULL,
    Credits INT NOT NULL,
    Dept_ID VARCHAR(10) NOT NULL,
    Instructor_ID VARCHAR(10) NOT NULL,
    CONSTRAINT chk_course_id CHECK (Course_ID <> ''),
    CONSTRAINT chk_course_title CHECK (Title <> ''),
    CONSTRAINT chk_course_credits CHECK (Credits > 0 AND Credits <= 6),
    CONSTRAINT fk_course_dept FOREIGN KEY (Dept_ID) 
        REFERENCES Department(Dept_ID)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_course_instructor FOREIGN KEY (Instructor_ID) 
        REFERENCES Instructor(Instructor_ID)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- ============================================================================
-- Table 5: ENROLLMENT
-- ============================================================================
CREATE TABLE Enrollment (
    Enroll_ID VARCHAR(10) PRIMARY KEY,
    Student_ID VARCHAR(10) NOT NULL,
    Course_ID VARCHAR(10) NOT NULL,
    Marks DECIMAL(5,2) DEFAULT NULL,
    Grade VARCHAR(2) DEFAULT NULL,
    CONSTRAINT chk_enroll_id CHECK (Enroll_ID <> ''),
    CONSTRAINT chk_marks CHECK (Marks IS NULL OR (Marks BETWEEN 0 AND 100)),
    CONSTRAINT chk_grade CHECK (Grade IS NULL OR Grade IN ('A+', 'A', 'B+', 'B', 'C', 'D', 'F')),
    CONSTRAINT uk_student_course UNIQUE (Student_ID, Course_ID),
    CONSTRAINT fk_enrollment_student FOREIGN KEY (Student_ID) 
        REFERENCES Student(Student_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_enrollment_course FOREIGN KEY (Course_ID) 
        REFERENCES Course(Course_ID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- ============================================================================
-- Create Indexes for Performance Optimization
-- ============================================================================

-- Index on foreign keys for faster joins
CREATE INDEX idx_instructor_dept ON Instructor(Dept_ID);
CREATE INDEX idx_student_dept ON Student(Dept_ID);
CREATE INDEX idx_course_dept ON Course(Dept_ID);
CREATE INDEX idx_course_instructor ON Course(Instructor_ID);
CREATE INDEX idx_enrollment_student ON Enrollment(Student_ID);
CREATE INDEX idx_enrollment_course ON Enrollment(Course_ID);

-- Index on email columns for faster lookups
CREATE INDEX idx_instructor_email ON Instructor(Email);
CREATE INDEX idx_student_email ON Student(Email);

-- ============================================================================
-- Verify Table Creation
-- ============================================================================

-- Display all tables
SELECT 'Tables created successfully!' AS Status;

-- Show table structures (MySQL/MariaDB syntax)
-- DESCRIBE Department;
-- DESCRIBE Instructor;
-- DESCRIBE Student;
-- DESCRIBE Course;
-- DESCRIBE Enrollment;

-- ============================================================================
-- End of Table Creation Script
-- ============================================================================
