-- ============================================================================
-- Part B – SQL Implementation
-- University Course Management System - Data Insertion
-- Inserting 10+ rows in each table with diverse, realistic data
-- ============================================================================

-- ============================================================================
-- Insert Data into DEPARTMENT Table (12 departments)
-- ============================================================================
INSERT INTO Department (Dept_ID, Dept_Name, HOD_Name) VALUES
('CSE', 'Computer Science and Engineering', 'Dr. Rajesh Kumar'),
('ECE', 'Electronics and Communication Engineering', 'Dr. Priya Sharma'),
('ME', 'Mechanical Engineering', 'Dr. Arun Patel'),
('CE', 'Civil Engineering', 'Dr. Meera Reddy'),
('EE', 'Electrical Engineering', 'Dr. Suresh Gupta'),
('IT', 'Information Technology', 'Dr. Anita Desai'),
('BT', 'Biotechnology', 'Dr. Vikram Singh'),
('CH', 'Chemical Engineering', 'Dr. Lakshmi Iyer'),
('AE', 'Aerospace Engineering', 'Dr. Karthik Menon'),
('MBA', 'Master of Business Administration', 'Dr. Neha Kapoor'),
('MCA', 'Master of Computer Applications', 'Dr. Ravi Verma'),
('PHY', 'Physics', 'Dr. Sanjay Joshi');

-- ============================================================================
-- Insert Data into INSTRUCTOR Table (15 instructors)
-- ============================================================================
INSERT INTO Instructor (Instructor_ID, Name, Email, Dept_ID) VALUES
('I001', 'Dr. Amit Verma', 'amit.verma@university.edu', 'CSE'),
('I002', 'Prof. Sneha Rao', 'sneha.rao@university.edu', 'CSE'),
('I003', 'Dr. Ramesh Nair', 'ramesh.nair@university.edu', 'ECE'),
('I004', 'Prof. Kavita Jain', 'kavita.jain@university.edu', 'ME'),
('I005', 'Dr. Deepak Malhotra', 'deepak.malhotra@university.edu', 'CE'),
('I006', 'Prof. Sunita Agarwal', 'sunita.agarwal@university.edu', 'EE'),
('I007', 'Dr. Manish Tiwari', 'manish.tiwari@university.edu', 'IT'),
('I008', 'Prof. Pooja Mehta', 'pooja.mehta@university.edu', 'BT'),
('I009', 'Dr. Arjun Pillai', 'arjun.pillai@university.edu', 'CH'),
('I010', 'Prof. Divya Krishnan', 'divya.krishnan@university.edu', 'AE'),
('I011', 'Dr. Rohit Bansal', 'rohit.bansal@university.edu', 'MBA'),
('I012', 'Prof. Anjali Saxena', 'anjali.saxena@university.edu', 'MCA'),
('I013', 'Dr. Vikas Choudhary', 'vikas.choudhary@university.edu', 'CSE'),
('I014', 'Prof. Nisha Pandey', 'nisha.pandey@university.edu', 'IT'),
('I015', 'Dr. Siddharth Bhatt', 'siddharth.bhatt@university.edu', 'PHY');

-- ============================================================================
-- Insert Data into STUDENT Table (20 students)
-- ============================================================================
INSERT INTO Student (Student_ID, Name, Email, Dept_ID, Year) VALUES
('S001', 'Aarav Sharma', 'aarav.sharma@student.edu', 'CSE', 3),
('S002', 'Diya Patel', 'diya.patel@student.edu', 'CSE', 2),
('S003', 'Vihaan Gupta', 'vihaan.gupta@student.edu', 'ECE', 4),
('S004', 'Ananya Singh', 'ananya.singh@student.edu', 'ME', 1),
('S005', 'Arjun Reddy', 'arjun.reddy@student.edu', 'CE', 3),
('S006', 'Isha Verma', 'isha.verma@student.edu', 'EE', 2),
('S007', 'Kabir Malhotra', 'kabir.malhotra@student.edu', 'IT', 4),
('S008', 'Myra Desai', 'myra.desai@student.edu', 'BT', 1),
('S009', 'Reyansh Kumar', 'reyansh.kumar@student.edu', 'CH', 3),
('S010', 'Saanvi Iyer', 'saanvi.iyer@student.edu', 'AE', 2),
('S011', 'Advait Nair', 'advait.nair@student.edu', 'CSE', 4),
('S012', 'Kiara Joshi', 'kiara.joshi@student.edu', 'IT', 3),
('S013', 'Vivaan Pillai', 'vivaan.pillai@student.edu', 'CSE', 1),
('S014', 'Aanya Menon', 'aanya.menon@student.edu', 'ECE', 2),
('S015', 'Dhruv Kapoor', 'dhruv.kapoor@student.edu', 'MBA', 1),
('S016', 'Navya Bansal', 'navya.bansal@student.edu', 'MCA', 2),
('S017', 'Atharv Saxena', 'atharv.saxena@student.edu', 'CSE', 3),
('S018', 'Pari Choudhary', 'pari.choudhary@student.edu', 'IT', 2),
('S019', 'Shaurya Bhatt', 'shaurya.bhatt@student.edu', 'EE', 4),
('S020', 'Anvi Agarwal', 'anvi.agarwal@student.edu', 'ME', 1);

-- ============================================================================
-- Insert Data into COURSE Table (18 courses)
-- ============================================================================
INSERT INTO Course (Course_ID, Title, Credits, Dept_ID, Instructor_ID) VALUES
('CSE101', 'Introduction to Programming', 4, 'CSE', 'I001'),
('CSE201', 'Data Structures and Algorithms', 4, 'CSE', 'I002'),
('CSE301', 'Database Management Systems', 3, 'CSE', 'I001'),
('CSE401', 'Machine Learning', 4, 'CSE', 'I013'),
('ECE101', 'Digital Electronics', 3, 'ECE', 'I003'),
('ECE201', 'Signal Processing', 4, 'ECE', 'I003'),
('ME101', 'Engineering Mechanics', 3, 'ME', 'I004'),
('ME201', 'Thermodynamics', 4, 'ME', 'I004'),
('CE101', 'Surveying', 3, 'CE', 'I005'),
('EE101', 'Circuit Theory', 4, 'EE', 'I006'),
('IT101', 'Web Technologies', 3, 'IT', 'I007'),
('IT201', 'Software Engineering', 4, 'IT', 'I014'),
('IT301', 'Cloud Computing', 3, 'IT', 'I007'),
('BT101', 'Molecular Biology', 4, 'BT', 'I008'),
('CH101', 'Chemical Process Calculations', 3, 'CH', 'I009'),
('AE101', 'Aerodynamics', 4, 'AE', 'I010'),
('MBA101', 'Principles of Management', 3, 'MBA', 'I011'),
('MCA101', 'Advanced Java Programming', 4, 'MCA', 'I012');

-- ============================================================================
-- Insert Data into ENROLLMENT Table (35 enrollments)
-- ============================================================================
INSERT INTO Enrollment (Enroll_ID, Student_ID, Course_ID, Marks, Grade) VALUES
-- Student S001 (CSE, Year 3) - 3 courses
('E001', 'S001', 'CSE201', 88.50, 'A'),
('E002', 'S001', 'CSE301', 92.00, 'A+'),
('E003', 'S001', 'CSE401', 85.75, 'A'),

-- Student S002 (CSE, Year 2) - 2 courses
('E004', 'S002', 'CSE101', 78.00, 'B+'),
('E005', 'S002', 'CSE201', 82.50, 'A'),

-- Student S003 (ECE, Year 4) - 2 courses
('E006', 'S003', 'ECE201', 90.00, 'A+'),
('E007', 'S003', 'ECE101', 87.25, 'A'),

-- Student S004 (ME, Year 1) - 1 course
('E008', 'S004', 'ME101', 75.50, 'B+'),

-- Student S005 (CE, Year 3) - 2 courses
('E009', 'S005', 'CE101', 80.00, 'A'),
('E010', 'S005', 'EE101', 76.50, 'B+'),

-- Student S006 (EE, Year 2) - 2 courses
('E011', 'S006', 'EE101', 91.00, 'A+'),
('E012', 'S006', 'CSE101', 84.00, 'A'),

-- Student S007 (IT, Year 4) - 3 courses
('E013', 'S007', 'IT101', 95.00, 'A+'),
('E014', 'S007', 'IT201', 89.50, 'A'),
('E015', 'S007', 'IT301', 93.25, 'A+'),

-- Student S008 (BT, Year 1) - 1 course
('E016', 'S008', 'BT101', 72.00, 'B'),

-- Student S009 (CH, Year 3) - 1 course
('E017', 'S009', 'CH101', 79.50, 'B+'),

-- Student S010 (AE, Year 2) - 2 courses
('E018', 'S010', 'AE101', 86.00, 'A'),
('E019', 'S010', 'ME101', 81.75, 'A'),

-- Student S011 (CSE, Year 4) - 3 courses
('E020', 'S011', 'CSE301', 94.00, 'A+'),
('E021', 'S011', 'CSE401', 90.50, 'A+'),
('E022', 'S011', 'IT301', 87.00, 'A'),

-- Student S012 (IT, Year 3) - 3 courses
('E023', 'S012', 'IT101', 83.50, 'A'),
('E024', 'S012', 'IT201', 88.00, 'A'),
('E025', 'S012', 'IT301', 85.25, 'A'),

-- Student S013 (CSE, Year 1) - 1 course
('E026', 'S013', 'CSE101', 70.00, 'B'),

-- Student S014 (ECE, Year 2) - 2 courses
('E027', 'S014', 'ECE101', 84.50, 'A'),
('E028', 'S014', 'ECE201', 80.75, 'A'),

-- Student S015 (MBA, Year 1) - 1 course
('E029', 'S015', 'MBA101', 77.00, 'B+'),

-- Student S016 (MCA, Year 2) - 2 courses
('E030', 'S016', 'MCA101', 89.00, 'A'),
('E031', 'S016', 'IT201', 86.50, 'A'),

-- Student S017 (CSE, Year 3) - 2 courses
('E032', 'S017', 'CSE201', 91.50, 'A+'),
('E033', 'S017', 'CSE301', 88.75, 'A'),

-- Student S018 (IT, Year 2) - 2 courses
('E034', 'S018', 'IT101', 80.00, 'A'),
('E035', 'S018', 'CSE101', 75.00, 'B+');

-- Note: Students S019 and S020 have no enrollments (for Query 6)

-- ============================================================================
-- Verify Data Insertion
-- ============================================================================

-- Count records in each table
SELECT 'Department' AS Table_Name, COUNT(*) AS Record_Count FROM Department
UNION ALL
SELECT 'Instructor', COUNT(*) FROM Instructor
UNION ALL
SELECT 'Student', COUNT(*) FROM Student
UNION ALL
SELECT 'Course', COUNT(*) FROM Course
UNION ALL
SELECT 'Enrollment', COUNT(*) FROM Enrollment;

-- ============================================================================
-- Display Sample Data from Each Table
-- ============================================================================

SELECT '=== DEPARTMENT TABLE ===' AS Info;
SELECT * FROM Department LIMIT 5;

SELECT '=== INSTRUCTOR TABLE ===' AS Info;
SELECT * FROM Instructor LIMIT 5;

SELECT '=== STUDENT TABLE ===' AS Info;
SELECT * FROM Student LIMIT 5;

SELECT '=== COURSE TABLE ===' AS Info;
SELECT * FROM Course LIMIT 5;

SELECT '=== ENROLLMENT TABLE ===' AS Info;
SELECT * FROM Enrollment LIMIT 5;

-- ============================================================================
-- Demonstrate Referential Integrity
-- ============================================================================

-- Example 1: Try to insert a student with non-existent department (will fail)
-- INSERT INTO Student VALUES ('S999', 'Test Student', 'test@student.edu', 'XXX', 1);
-- Error: Foreign key constraint fails

-- Example 2: Try to delete a department that has students (will fail)
-- DELETE FROM Department WHERE Dept_ID = 'CSE';
-- Error: Cannot delete due to RESTRICT constraint

-- Example 3: Update department ID (will cascade to related tables)
-- UPDATE Department SET Dept_ID = 'CS' WHERE Dept_ID = 'CSE';
-- This will update all related foreign keys in Instructor, Student, and Course tables

-- Example 4: Delete an enrollment (will succeed - CASCADE delete)
-- DELETE FROM Enrollment WHERE Enroll_ID = 'E001';
-- This will successfully delete the enrollment

-- Example 5: Try to insert duplicate enrollment (will fail)
-- INSERT INTO Enrollment VALUES ('E999', 'S001', 'CSE201', 95.00, 'A+');
-- Error: Duplicate entry for unique constraint (Student_ID, Course_ID)

SELECT 'Data insertion completed successfully!' AS Status;
SELECT 'Referential integrity is maintained across all tables.' AS Integrity_Status;

-- ============================================================================
-- End of Data Insertion Script
-- ============================================================================
