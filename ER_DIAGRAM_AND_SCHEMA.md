# Part A – Database Design

## 1. Entities, Attributes, and Relationships

### Entities and Attributes:

#### 1. DEPARTMENT
- **Dept_ID** (Primary Key) - Unique identifier for department
- Dept_Name - Name of the department
- HOD_Name - Head of Department name

#### 2. INSTRUCTOR
- **Instructor_ID** (Primary Key) - Unique identifier for instructor
- Name - Instructor's full name
- Email - Instructor's email address
- Dept_ID (Foreign Key) - References Department

#### 3. STUDENT
- **Student_ID** (Primary Key) - Unique identifier for student
- Name - Student's full name
- Email - Student's email address
- Dept_ID (Foreign Key) - References Department
- Year - Current year of study (1-4)

#### 4. COURSE
- **Course_ID** (Primary Key) - Unique identifier for course
- Title - Course title/name
- Credits - Credit hours for the course
- Dept_ID (Foreign Key) - References Department
- Instructor_ID (Foreign Key) - References Instructor

#### 5. ENROLLMENT
- **Enroll_ID** (Primary Key) - Unique identifier for enrollment
- Student_ID (Foreign Key) - References Student
- Course_ID (Foreign Key) - References Course
- Marks - Marks obtained by student
- Grade - Letter grade (A+, A, B+, B, C, D, F)

---

## 2. Relationships and Cardinalities

### Relationship 1: DEPARTMENT - INSTRUCTOR
- **Type**: One-to-Many (1:N)
- **Description**: One department can have many instructors, but each instructor belongs to exactly one department
- **Cardinality**: 1 Department : N Instructors

### Relationship 2: DEPARTMENT - STUDENT
- **Type**: One-to-Many (1:N)
- **Description**: One department can have many students, but each student belongs to exactly one department
- **Cardinality**: 1 Department : N Students

### Relationship 3: DEPARTMENT - COURSE
- **Type**: One-to-Many (1:N)
- **Description**: One department can offer many courses, but each course belongs to exactly one department
- **Cardinality**: 1 Department : N Courses

### Relationship 4: INSTRUCTOR - COURSE
- **Type**: One-to-Many (1:N)
- **Description**: One instructor can teach many courses, but each course is taught by exactly one instructor
- **Cardinality**: 1 Instructor : N Courses

### Relationship 5: STUDENT - ENROLLMENT - COURSE
- **Type**: Many-to-Many (M:N) through ENROLLMENT
- **Description**: Students can enroll in multiple courses, and courses can have multiple students enrolled
- **Cardinality**: M Students : N Courses
- **Bridge Entity**: ENROLLMENT (contains enrollment details like marks and grades)

---

## 3. ER Diagram (Textual Representation)

```
┌─────────────────┐
│   DEPARTMENT    │
├─────────────────┤
│ PK: Dept_ID     │
│     Dept_Name   │
│     HOD_Name    │
└────────┬────────┘
         │
         │ 1
         │
         │ N
    ┌────┴────┬──────────────┬──────────────┐
    │         │              │              │
┌───▼─────────▼──┐   ┌───────▼──────┐   ┌──▼──────────┐
│   INSTRUCTOR   │   │   STUDENT    │   │   COURSE    │
├────────────────┤   ├──────────────┤   ├─────────────┤
│PK:Instructor_ID│   │PK:Student_ID │   │PK:Course_ID │
│   Name         │   │   Name       │   │   Title     │
│   Email        │   │   Email      │   │   Credits   │
│FK:Dept_ID      │   │FK:Dept_ID    │   │FK:Dept_ID   │
└────────┬───────┘   │   Year       │   │FK:Instructor│
         │           └──────┬───────┘   └─────┬───────┘
         │ 1                │ N               │ N
         │                  │                 │
         │ N                │                 │
         │                  │    M        N   │
         │                  └────┬────────┬───┘
         │                       │        │
         └───────────────────────┤        │
                                 │        │
                          ┌──────▼────────▼──┐
                          │   ENROLLMENT     │
                          ├──────────────────┤
                          │ PK: Enroll_ID    │
                          │ FK: Student_ID   │
                          │ FK: Course_ID    │
                          │     Marks        │
                          │     Grade        │
                          └──────────────────┘
```

---

## 4. Normalized Relational Schemas (3NF)

### Analysis of Normalization:

#### First Normal Form (1NF):
- All tables have atomic values
- Each column contains only single values
- No repeating groups
- ✓ All tables are in 1NF

#### Second Normal Form (2NF):
- Must be in 1NF
- No partial dependencies (all non-key attributes fully dependent on primary key)
- ✓ All tables have single-attribute primary keys or full dependency on composite keys
- ✓ All tables are in 2NF

#### Third Normal Form (3NF):
- Must be in 2NF
- No transitive dependencies (non-key attributes depend only on primary key)
- ✓ All non-key attributes depend directly on primary key only
- ✓ All tables are in 3NF

---

## 5. Final Normalized Schema with Keys and Constraints

### Table 1: DEPARTMENT
```
DEPARTMENT(Dept_ID, Dept_Name, HOD_Name)
```
- **Primary Key**: Dept_ID
- **Constraints**:
  - Dept_ID: NOT NULL, UNIQUE
  - Dept_Name: NOT NULL, UNIQUE
  - HOD_Name: NOT NULL

---

### Table 2: INSTRUCTOR
```
INSTRUCTOR(Instructor_ID, Name, Email, Dept_ID)
```
- **Primary Key**: Instructor_ID
- **Foreign Key**: Dept_ID REFERENCES DEPARTMENT(Dept_ID)
- **Constraints**:
  - Instructor_ID: NOT NULL, UNIQUE
  - Name: NOT NULL
  - Email: NOT NULL, UNIQUE
  - Dept_ID: NOT NULL
  - ON DELETE: RESTRICT (Cannot delete department with instructors)
  - ON UPDATE: CASCADE

---

### Table 3: STUDENT
```
STUDENT(Student_ID, Name, Email, Dept_ID, Year)
```
- **Primary Key**: Student_ID
- **Foreign Key**: Dept_ID REFERENCES DEPARTMENT(Dept_ID)
- **Constraints**:
  - Student_ID: NOT NULL, UNIQUE
  - Name: NOT NULL
  - Email: NOT NULL, UNIQUE
  - Dept_ID: NOT NULL
  - Year: NOT NULL, CHECK (Year BETWEEN 1 AND 4)
  - ON DELETE: RESTRICT (Cannot delete department with students)
  - ON UPDATE: CASCADE

---

### Table 4: COURSE
```
COURSE(Course_ID, Title, Credits, Dept_ID, Instructor_ID)
```
- **Primary Key**: Course_ID
- **Foreign Keys**: 
  - Dept_ID REFERENCES DEPARTMENT(Dept_ID)
  - Instructor_ID REFERENCES INSTRUCTOR(Instructor_ID)
- **Constraints**:
  - Course_ID: NOT NULL, UNIQUE
  - Title: NOT NULL
  - Credits: NOT NULL, CHECK (Credits > 0)
  - Dept_ID: NOT NULL
  - Instructor_ID: NOT NULL
  - ON DELETE: RESTRICT (Cannot delete department/instructor with courses)
  - ON UPDATE: CASCADE

---

### Table 5: ENROLLMENT
```
ENROLLMENT(Enroll_ID, Student_ID, Course_ID, Marks, Grade)
```
- **Primary Key**: Enroll_ID
- **Foreign Keys**: 
  - Student_ID REFERENCES STUDENT(Student_ID)
  - Course_ID REFERENCES COURSE(Course_ID)
- **Constraints**:
  - Enroll_ID: NOT NULL, UNIQUE
  - Student_ID: NOT NULL
  - Course_ID: NOT NULL
  - Marks: CHECK (Marks BETWEEN 0 AND 100)
  - Grade: CHECK (Grade IN ('A+', 'A', 'B+', 'B', 'C', 'D', 'F'))
  - UNIQUE(Student_ID, Course_ID) - A student cannot enroll in same course twice
  - ON DELETE: CASCADE (Delete enrollments when student/course is deleted)
  - ON UPDATE: CASCADE

---

## 6. Referential Integrity Rules

1. **Department → Instructor**: An instructor must belong to an existing department
2. **Department → Student**: A student must belong to an existing department
3. **Department → Course**: A course must belong to an existing department
4. **Instructor → Course**: A course must be taught by an existing instructor
5. **Student → Enrollment**: An enrollment must reference an existing student
6. **Course → Enrollment**: An enrollment must reference an existing course

---

## 7. Business Rules

1. Each department must have a unique name and ID
2. Each instructor must have a unique email address
3. Each student must have a unique email address
4. Students must be in year 1, 2, 3, or 4
5. Course credits must be positive
6. Marks must be between 0 and 100
7. A student cannot enroll in the same course twice
8. Grades must be one of: A+, A, B+, B, C, D, F
9. Cannot delete a department that has instructors, students, or courses
10. Deleting a student or course will cascade delete their enrollments
