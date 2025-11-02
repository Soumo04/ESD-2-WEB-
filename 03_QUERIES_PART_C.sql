-- ============================================================================
-- Part C – SQL Queries
-- University Course Management System - Complex Queries
-- ============================================================================

-- ============================================================================
-- Query 1: List all students enrolled in at least two different courses
-- ============================================================================
SELECT '=== QUERY 1: Students enrolled in at least 2 courses ===' AS Query_Info;

SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    s.Email,
    s.Dept_ID,
    COUNT(e.Course_ID) AS Number_of_Courses
FROM 
    Student s
    INNER JOIN Enrollment e ON s.Student_ID = e.Student_ID
GROUP BY 
    s.Student_ID, s.Name, s.Email, s.Dept_ID
HAVING 
    COUNT(e.Course_ID) >= 2
ORDER BY 
    Number_of_Courses DESC, s.Name;

-- ============================================================================
-- Query 2: Display the top three courses with the highest number of enrollments
-- ============================================================================
SELECT '=== QUERY 2: Top 3 courses with highest enrollments ===' AS Query_Info;

SELECT 
    c.Course_ID,
    c.Title AS Course_Title,
    c.Credits,
    d.Dept_Name,
    i.Name AS Instructor_Name,
    COUNT(e.Enroll_ID) AS Total_Enrollments
FROM 
    Course c
    LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
    INNER JOIN Department d ON c.Dept_ID = d.Dept_ID
    INNER JOIN Instructor i ON c.Instructor_ID = i.Instructor_ID
GROUP BY 
    c.Course_ID, c.Title, c.Credits, d.Dept_Name, i.Name
ORDER BY 
    Total_Enrollments DESC, c.Title
LIMIT 3;

-- ============================================================================
-- Query 3: Retrieve the average marks of students for each course
-- ============================================================================
SELECT '=== QUERY 3: Average marks for each course ===' AS Query_Info;

SELECT 
    c.Course_ID,
    c.Title AS Course_Title,
    c.Credits,
    d.Dept_Name,
    COUNT(e.Student_ID) AS Total_Students,
    ROUND(AVG(e.Marks), 2) AS Average_Marks,
    MIN(e.Marks) AS Minimum_Marks,
    MAX(e.Marks) AS Maximum_Marks
FROM 
    Course c
    LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
    INNER JOIN Department d ON c.Dept_ID = d.Dept_ID
GROUP BY 
    c.Course_ID, c.Title, c.Credits, d.Dept_Name
ORDER BY 
    Average_Marks DESC;

-- ============================================================================
-- Query 4: Find the instructors who teach all the courses offered by their department
-- ============================================================================
SELECT '=== QUERY 4: Instructors teaching all courses in their department ===' AS Query_Info;

SELECT 
    i.Instructor_ID,
    i.Name AS Instructor_Name,
    i.Email,
    d.Dept_Name,
    COUNT(c.Course_ID) AS Courses_Taught,
    dept_courses.Total_Dept_Courses
FROM 
    Instructor i
    INNER JOIN Department d ON i.Dept_ID = d.Dept_ID
    INNER JOIN Course c ON i.Instructor_ID = c.Instructor_ID
    INNER JOIN (
        SELECT Dept_ID, COUNT(*) AS Total_Dept_Courses
        FROM Course
        GROUP BY Dept_ID
    ) dept_courses ON i.Dept_ID = dept_courses.Dept_ID
GROUP BY 
    i.Instructor_ID, i.Name, i.Email, d.Dept_Name, dept_courses.Total_Dept_Courses
HAVING 
    COUNT(c.Course_ID) = dept_courses.Total_Dept_Courses
ORDER BY 
    d.Dept_Name, i.Name;

-- ============================================================================
-- Query 5: Display department-wise total courses and average credits
-- ============================================================================
SELECT '=== QUERY 5: Department-wise course statistics ===' AS Query_Info;

SELECT 
    d.Dept_ID,
    d.Dept_Name,
    d.HOD_Name,
    COUNT(c.Course_ID) AS Total_Courses,
    ROUND(AVG(c.Credits), 2) AS Average_Credits,
    SUM(c.Credits) AS Total_Credits,
    MIN(c.Credits) AS Min_Credits,
    MAX(c.Credits) AS Max_Credits
FROM 
    Department d
    LEFT JOIN Course c ON d.Dept_ID = c.Dept_ID
GROUP BY 
    d.Dept_ID, d.Dept_Name, d.HOD_Name
ORDER BY 
    Total_Courses DESC, d.Dept_Name;

-- ============================================================================
-- Query 6: Show students who have not enrolled in any course
-- ============================================================================
SELECT '=== QUERY 6: Students with no enrollments ===' AS Query_Info;

SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    s.Email,
    d.Dept_Name,
    s.Year
FROM 
    Student s
    INNER JOIN Department d ON s.Dept_ID = d.Dept_ID
    LEFT JOIN Enrollment e ON s.Student_ID = e.Student_ID
WHERE 
    e.Enroll_ID IS NULL
ORDER BY 
    s.Year, s.Name;

-- ============================================================================
-- Query 7: Retrieve students and instructors belonging to the same department
-- ============================================================================
SELECT '=== QUERY 7: Students and Instructors in same department ===' AS Query_Info;

SELECT 
    d.Dept_ID,
    d.Dept_Name,
    s.Student_ID,
    s.Name AS Student_Name,
    s.Year AS Student_Year,
    i.Instructor_ID,
    i.Name AS Instructor_Name
FROM 
    Department d
    INNER JOIN Student s ON d.Dept_ID = s.Dept_ID
    INNER JOIN Instructor i ON d.Dept_ID = i.Dept_ID
ORDER BY 
    d.Dept_Name, s.Name, i.Name;

-- ============================================================================
-- Query 8: List students who scored above their department's average marks
-- ============================================================================
SELECT '=== QUERY 8: Students scoring above department average ===' AS Query_Info;

SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    d.Dept_Name,
    ROUND(AVG(e.Marks), 2) AS Student_Avg_Marks,
    dept_avg.Dept_Avg_Marks,
    ROUND(AVG(e.Marks) - dept_avg.Dept_Avg_Marks, 2) AS Marks_Above_Dept_Avg
FROM 
    Student s
    INNER JOIN Department d ON s.Dept_ID = d.Dept_ID
    INNER JOIN Enrollment e ON s.Student_ID = e.Student_ID
    INNER JOIN (
        SELECT 
            s2.Dept_ID,
            ROUND(AVG(e2.Marks), 2) AS Dept_Avg_Marks
        FROM 
            Student s2
            INNER JOIN Enrollment e2 ON s2.Student_ID = e2.Student_ID
        GROUP BY 
            s2.Dept_ID
    ) dept_avg ON s.Dept_ID = dept_avg.Dept_ID
GROUP BY 
    s.Student_ID, s.Name, d.Dept_Name, dept_avg.Dept_Avg_Marks
HAVING 
    AVG(e.Marks) > dept_avg.Dept_Avg_Marks
ORDER BY 
    Marks_Above_Dept_Avg DESC, s.Name;

-- ============================================================================
-- Query 9: Update grades by increasing marks by 5% for all students in CSE department
-- ============================================================================
SELECT '=== QUERY 9: Before Update - CSE Department Marks ===' AS Query_Info;

-- Show current marks before update
SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    c.Course_ID,
    c.Title AS Course_Title,
    e.Marks AS Current_Marks,
    e.Grade AS Current_Grade
FROM 
    Student s
    INNER JOIN Enrollment e ON s.Student_ID = e.Student_ID
    INNER JOIN Course c ON e.Course_ID = c.Course_ID
WHERE 
    s.Dept_ID = 'CSE'
ORDER BY 
    s.Name, c.Course_ID;

-- Perform the update
UPDATE Enrollment e
INNER JOIN Student s ON e.Student_ID = s.Student_ID
SET e.Marks = LEAST(e.Marks * 1.05, 100)  -- Increase by 5%, but cap at 100
WHERE s.Dept_ID = 'CSE';

-- Update grades based on new marks
UPDATE Enrollment e
INNER JOIN Student s ON e.Student_ID = s.Student_ID
SET e.Grade = CASE
    WHEN e.Marks >= 90 THEN 'A+'
    WHEN e.Marks >= 80 THEN 'A'
    WHEN e.Marks >= 70 THEN 'B+'
    WHEN e.Marks >= 60 THEN 'B'
    WHEN e.Marks >= 50 THEN 'C'
    WHEN e.Marks >= 40 THEN 'D'
    ELSE 'F'
END
WHERE s.Dept_ID = 'CSE';

SELECT '=== QUERY 9: After Update - CSE Department Marks (5% increase) ===' AS Query_Info;

-- Show marks after update
SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    c.Course_ID,
    c.Title AS Course_Title,
    e.Marks AS Updated_Marks,
    e.Grade AS Updated_Grade
FROM 
    Student s
    INNER JOIN Enrollment e ON s.Student_ID = e.Student_ID
    INNER JOIN Course c ON e.Course_ID = c.Course_ID
WHERE 
    s.Dept_ID = 'CSE'
ORDER BY 
    s.Name, c.Course_ID;

-- ============================================================================
-- Query 10: Delete all courses that have no enrollments
-- ============================================================================
SELECT '=== QUERY 10: Before Delete - Courses with no enrollments ===' AS Query_Info;

-- Show courses with no enrollments before deletion
SELECT 
    c.Course_ID,
    c.Title AS Course_Title,
    c.Credits,
    d.Dept_Name,
    i.Name AS Instructor_Name,
    COUNT(e.Enroll_ID) AS Enrollment_Count
FROM 
    Course c
    INNER JOIN Department d ON c.Dept_ID = d.Dept_ID
    INNER JOIN Instructor i ON c.Instructor_ID = i.Instructor_ID
    LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
GROUP BY 
    c.Course_ID, c.Title, c.Credits, d.Dept_Name, i.Name
HAVING 
    COUNT(e.Enroll_ID) = 0
ORDER BY 
    c.Course_ID;

-- Perform the deletion
DELETE c FROM Course c
LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
WHERE e.Enroll_ID IS NULL;

SELECT '=== QUERY 10: After Delete - Verification ===' AS Query_Info;

-- Verify deletion by showing all remaining courses
SELECT 
    c.Course_ID,
    c.Title AS Course_Title,
    COUNT(e.Enroll_ID) AS Enrollment_Count
FROM 
    Course c
    LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
GROUP BY 
    c.Course_ID, c.Title
ORDER BY 
    Enrollment_Count, c.Course_ID;

-- ============================================================================
-- Additional Analytical Queries (Bonus)
-- ============================================================================

-- Bonus Query 1: Top performing students (by average marks)
SELECT '=== BONUS: Top 5 Performing Students ===' AS Query_Info;

SELECT 
    s.Student_ID,
    s.Name AS Student_Name,
    d.Dept_Name,
    s.Year,
    COUNT(e.Course_ID) AS Courses_Enrolled,
    ROUND(AVG(e.Marks), 2) AS Average_Marks,
    GROUP_CONCAT(e.Grade ORDER BY e.Grade) AS Grades_Obtained
FROM 
    Student s
    INNER JOIN Department d ON s.Dept_ID = d.Dept_ID
    INNER JOIN Enrollment e ON s.Student_ID = e.Student_ID
GROUP BY 
    s.Student_ID, s.Name, d.Dept_Name, s.Year
ORDER BY 
    Average_Marks DESC, Courses_Enrolled DESC
LIMIT 5;

-- Bonus Query 2: Instructor workload analysis
SELECT '=== BONUS: Instructor Workload Analysis ===' AS Query_Info;

SELECT 
    i.Instructor_ID,
    i.Name AS Instructor_Name,
    d.Dept_Name,
    COUNT(DISTINCT c.Course_ID) AS Courses_Teaching,
    SUM(c.Credits) AS Total_Credits,
    COUNT(DISTINCT e.Student_ID) AS Total_Students_Teaching
FROM 
    Instructor i
    INNER JOIN Department d ON i.Dept_ID = d.Dept_ID
    LEFT JOIN Course c ON i.Instructor_ID = c.Instructor_ID
    LEFT JOIN Enrollment e ON c.Course_ID = e.Course_ID
GROUP BY 
    i.Instructor_ID, i.Name, d.Dept_Name
ORDER BY 
    Total_Students_Teaching DESC, Courses_Teaching DESC;

-- Bonus Query 3: Grade distribution analysis
SELECT '=== BONUS: Grade Distribution Analysis ===' AS Query_Info;

SELECT 
    e.Grade,
    COUNT(*) AS Number_of_Students,
    ROUND((COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Enrollment)), 2) AS Percentage,
    ROUND(AVG(e.Marks), 2) AS Avg_Marks_Range
FROM 
    Enrollment e
WHERE 
    e.Grade IS NOT NULL
GROUP BY 
    e.Grade
ORDER BY 
    FIELD(e.Grade, 'A+', 'A', 'B+', 'B', 'C', 'D', 'F');

-- ============================================================================
-- End of Query Script
-- ============================================================================

SELECT '=== ALL QUERIES COMPLETED SUCCESSFULLY ===' AS Final_Status;
