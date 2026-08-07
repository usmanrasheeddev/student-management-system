import { PrismaClient, Role, AccountStatus, AttendanceStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding GIFT University SAMS — Full Demo Data...');

  // Clean existing data
  await prisma.activityLog.deleteMany({});
  await prisma.attendanceRecord.deleteMany({});
  await prisma.attendanceSession.deleteMany({});
  await prisma.enrollment.deleteMany({});
  await prisma.classSection.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.student.deleteMany({});
  await prisma.teacher.deleteMany({});
  await prisma.user.deleteMany({});

  const adminPwHash = await bcrypt.hash('admin123', 10);
  const teacherPwHash = await bcrypt.hash('teacher123', 10);
  const studentPwHash = await bcrypt.hash('student123', 10);
  const parentPwHash = await bcrypt.hash('parent123', 10);
  const defaultPwHash = await bcrypt.hash('password123', 10);

  // ─── 1. Admin ───────────────────────────────────────────────
  const adminUser = await prisma.user.create({
    data: {
      name: 'Dr. Usman Rasheed (Administrator)',
      email: 'admin@sams.edu',
      passwordHash: adminPwHash,
      role: Role.ADMIN,
      status: AccountStatus.ACTIVE,
    },
  });

  // ─── 2. 10 Faculty Teachers ─────────────────────────────────
  const teacherDataList = [
    { name: 'Prof. Faizan Ahmad', email: 'teacher@sams.edu', code: 'TCH-2024-001', dept: 'Computer Science', desig: 'Associate Professor', phone: '+92 300 1234567' },
    { name: 'Dr. Tayyaba Sana', email: 'tayyaba@sams.edu', code: 'TCH-2024-002', dept: 'Software Engineering', desig: 'Assistant Professor', phone: '+92 300 7654321' },
    { name: 'Prof. Muhammad Tariq', email: 'tariq@sams.edu', code: 'TCH-2024-003', dept: 'Computer Science', desig: 'Professor & HOD', phone: '+92 301 9876543' },
    { name: 'Dr. Ayesha Malik', email: 'ayesha@sams.edu', code: 'TCH-2024-004', dept: 'Information Technology', desig: 'Assistant Professor', phone: '+92 302 4567890' },
    { name: 'Engr. Bilal Hassan', email: 'bilal@sams.edu', code: 'TCH-2024-005', dept: 'Computer Science', desig: 'Lecturer', phone: '+92 303 1122334' },
    { name: 'Dr. Zeeshan Ali', email: 'zeeshan@sams.edu', code: 'TCH-2024-006', dept: 'Software Engineering', desig: 'Associate Professor', phone: '+92 304 2233445' },
    { name: 'Prof. Sadia Khan', email: 'sadia@sams.edu', code: 'TCH-2024-007', dept: 'Computer Science', desig: 'Assistant Professor', phone: '+92 305 3344556' },
    { name: 'Engr. Hamza Farooq', email: 'hamza.teacher@sams.edu', code: 'TCH-2024-008', dept: 'Information Technology', desig: 'Lecturer', phone: '+92 306 4455667' },
    { name: 'Dr. Nabeel Ahmad', email: 'nabeel@sams.edu', code: 'TCH-2024-009', dept: 'Computer Science', desig: 'Associate Professor', phone: '+92 307 5566778' },
    { name: 'Prof. Maria Sheikh', email: 'maria@sams.edu', code: 'TCH-2024-010', dept: 'Software Engineering', desig: 'Assistant Professor', phone: '+92 308 6677889' },
  ];

  const teachers = [];
  for (const t of teacherDataList) {
    const created = await prisma.user.create({
      data: {
        name: t.name,
        email: t.email,
        passwordHash: teacherPwHash,
        role: Role.TEACHER,
        status: AccountStatus.ACTIVE,
        teacherProfile: {
          create: {
            teacherIdCode: t.code,
            department: t.dept,
            designation: t.desig,
            phone: t.phone,
          },
        },
      },
      include: { teacherProfile: true },
    });
    teachers.push(created);
  }

  // ─── 3. Parent Account ──────────────────────────────────────
  await prisma.user.create({
    data: {
      name: 'Nasir Mahmood (Parent)',
      email: 'parent@sams.edu',
      passwordHash: parentPwHash,
      role: Role.PARENT,
      status: AccountStatus.ACTIVE,
    },
  });

  // ─── 4. 100 Students (IDs: 100001–100100) ──────────────────
  const firstNames = ['Talha', 'Abu', 'Ali', 'Zainab', 'Hamza', 'Fatima', 'Usman', 'Sana', 'Omer', 'Maryam', 'Bilal', 'Hassan', 'Ayesha', 'Saad', 'Hira', 'Zain', 'Amna', 'Mustafa', 'Laiba', 'Shahzaib', 'Mahnoor', 'Ahmed', 'Iqra', 'Danial', 'Nimra', 'Asad', 'Farah', 'Haris', 'Khadija', 'Waqas', 'Anum', 'Taha', 'Rabia', 'Kashif', 'Sidra', 'Fahad', 'Saba', 'Adnan', 'Nida', 'Zohaib', 'Zunaira', 'Kamran', 'Mona', 'Moiz', 'Rimsha', 'Rehan', 'Sundas', 'Junaid', 'Bushra', 'Shoaib'];
  const lastNames = ['Nasir', 'Huraira', 'Raza', 'Bibi', 'Shah', 'Zahra', 'Ali', 'Khan', 'Farooq', 'Tariq', 'Ahmed', 'Mehmood', 'Malik', 'Hussain', 'Zafar', 'Abbas', 'Sheikh', 'Qureshi', 'Iqbal', 'Chaudhry', 'Siddiqui', 'Akram', 'Mirza', 'Riaz', 'Nawaz'];
  const depts = ['Computer Science', 'Software Engineering', 'Information Technology'];

  const students = [];
  for (let i = 1; i <= 100; i++) {
    const fn = firstNames[(i - 1) % firstNames.length];
    const ln = lastNames[(i - 1) % lastNames.length];
    const fullName = i === 1 ? 'Talha Nasir' : `${fn} ${ln}`;
    const email = i === 1 ? 'student@sams.edu' : `student${i.toString().padStart(3, '0')}@sams.edu`;
    const rollCode = `${100000 + i}`;
    const passHash = i === 1 ? studentPwHash : defaultPwHash;

    const created = await prisma.user.create({
      data: {
        name: fullName,
        email,
        passwordHash: passHash,
        role: Role.STUDENT,
        status: AccountStatus.ACTIVE,
        studentProfile: {
          create: {
            studentIdCode: rollCode,
            department: depts[i % 3],
            semester: ((i - 1) % 8) + 1,
            phone: `+92 321 ${(1000000 + i * 1234).toString().slice(0, 7)}`,
            address: 'Gujranwala, Punjab, Pakistan',
            parentName: `${ln} Mahmood`,
            parentPhone: `+92 300 ${(2000000 + i * 5678).toString().slice(0, 7)}`,
          },
        },
      },
      include: { studentProfile: true },
    });
    students.push(created);
  }

  // ─── 5. 6 Courses ──────────────────────────────────────────
  const courseCS = await prisma.course.create({
    data: { code: 'CS-301', name: 'Software Engineering', description: 'Principles of software architecture, requirements analysis, design patterns, and testing.', creditHours: 3, department: 'Computer Science' },
  });
  const courseDB = await prisma.course.create({
    data: { code: 'CS-305', name: 'Database Architecture & Systems', description: 'Relational database theory, SQL optimization, normalization, indexing, and Prisma ORM.', creditHours: 4, department: 'Computer Science' },
  });
  const courseAI = await prisma.course.create({
    data: { code: 'CS-401', name: 'Artificial Intelligence & ML', description: 'Neural networks, supervised learning, search algorithms, and intelligent agents.', creditHours: 3, department: 'Computer Science' },
  });
  const courseWeb = await prisma.course.create({
    data: { code: 'CS-204', name: 'Web Application Development', description: 'Full stack development with Next.js, React, Node.js, and TypeScript.', creditHours: 3, department: 'Software Engineering' },
  });
  const coursePatterns = await prisma.course.create({
    data: { code: 'SE-302', name: 'Software Design Patterns', description: 'Design patterns, microservices, clean code, and refactoring techniques.', creditHours: 3, department: 'Software Engineering' },
  });
  const courseDSA = await prisma.course.create({
    data: { code: 'CS-201', name: 'Data Structures & Algorithms', description: 'Trees, graphs, dynamic programming, sorting, and complexity analysis.', creditHours: 4, department: 'Computer Science' },
  });

  // ─── 6. 6 Class Sections ───────────────────────────────────
  const classConfigs = [
    { name: 'BSCS-6A', courseId: courseCS.id, teacherIdx: 0, year: '2025-2026', sem: 6 },
    { name: 'BSSE-6B', courseId: courseDB.id, teacherIdx: 1, year: '2025-2026', sem: 6 },
    { name: 'BSAI-8A', courseId: courseAI.id, teacherIdx: 2, year: '2025-2026', sem: 8 },
    { name: 'BSCS-4C', courseId: courseWeb.id, teacherIdx: 3, year: '2025-2026', sem: 4 },
    { name: 'BSSE-4A', courseId: coursePatterns.id, teacherIdx: 4, year: '2025-2026', sem: 4 },
    { name: 'BSCS-2B', courseId: courseDSA.id, teacherIdx: 5, year: '2025-2026', sem: 2 },
  ];

  const classSections: any[] = [];
  for (const cfg of classConfigs) {
    const cs = await prisma.classSection.create({
      data: {
        name: cfg.name,
        courseId: cfg.courseId,
        teacherId: teachers[cfg.teacherIdx].teacherProfile!.id,
        academicYear: cfg.year,
        semester: cfg.sem,
      },
    });
    classSections.push(cs);
  }

  // ─── 7. Enroll students across all 6 classes ───────────────
  const enrollData: { studentId: string; classSectionId: string }[] = [];
  students.forEach((s, idx) => {
    const sId = s.studentProfile!.id;
    // Every student enrolls in class 0 (BSCS-6A) and class 3 (BSCS-4C)
    enrollData.push({ studentId: sId, classSectionId: classSections[0].id });
    enrollData.push({ studentId: sId, classSectionId: classSections[3].id });
    // Even students: class 1 (BSSE-6B) + class 4 (BSSE-4A)
    if (idx % 2 === 0) {
      enrollData.push({ studentId: sId, classSectionId: classSections[1].id });
      enrollData.push({ studentId: sId, classSectionId: classSections[4].id });
    }
    // Odd students: class 2 (BSAI-8A) + class 5 (BSCS-2B)
    if (idx % 2 === 1) {
      enrollData.push({ studentId: sId, classSectionId: classSections[2].id });
      enrollData.push({ studentId: sId, classSectionId: classSections[5].id });
    }
  });
  await prisma.enrollment.createMany({ data: enrollData });

  // ─── 8. Attendance Sessions & Records for ALL 6 classes ────
  const sessionTopics = [
    'Introduction & Course Orientation',
    'Core Concepts & Fundamentals',
    'Architecture Overview & Design',
    'Practical Lab & Hands-on Demo',
    'Mid-term Review & Problem Solving',
    'Advanced Topics & Research Discussion',
    'Project Presentation & Peer Review',
    'Final Review & Exam Preparation',
  ];

  for (let c = 0; c < classSections.length; c++) {
    const currentClass = classSections[c];
    const teacherUserId = teachers[c % teachers.length].id;

    for (let d = 0; d < sessionTopics.length; d++) {
      const sessionDate = new Date();
      sessionDate.setDate(sessionDate.getDate() - (sessionTopics.length - d) * 2 - c);

      const session = await prisma.attendanceSession.create({
        data: {
          classSectionId: currentClass.id,
          date: sessionDate,
          topic: `${sessionTopics[d]} (${currentClass.name})`,
          createdById: teacherUserId,
        },
      });

      // Generate attendance records for enrolled students
      const enrolledStudents = enrollData
        .filter(e => e.classSectionId === currentClass.id)
        .map(e => e.studentId);

      const uniqueStudents = [...new Set(enrolledStudents)];

      const records = uniqueStudents.map((studentId, idx) => {
        let status: AttendanceStatus = AttendanceStatus.PRESENT;
        let remarks = 'Attended on time';
        const rand = (idx + d * 7 + c * 3) % 12;
        if (rand === 10) {
          status = AttendanceStatus.ABSENT;
          remarks = 'Absent without notice';
        } else if (rand === 11) {
          status = AttendanceStatus.LEAVE;
          remarks = 'Medical leave approved';
        } else if (rand === 9) {
          status = AttendanceStatus.ABSENT;
          remarks = 'Personal emergency';
        }

        return {
          attendanceSessionId: session.id,
          studentId,
          status,
          remarks,
        };
      });

      await prisma.attendanceRecord.createMany({ data: records });
    }
  }

  // ─── 9. Activity Logs ──────────────────────────────────────
  await prisma.activityLog.createMany({
    data: [
      { userId: adminUser.id, action: 'SYSTEM_INIT', details: 'Database seeded: 1 Admin, 10 Teachers, 100 Students, 6 Courses, 6 Classes, 48 Sessions.' },
      { userId: adminUser.id, action: 'BULK_ENROLLMENT', details: 'All 100 students enrolled across 6 class sections.' },
      { userId: teachers[0].id, action: 'ATTENDANCE_MARKED', details: 'Prof. Faizan marked attendance for BSCS-6A.' },
      { userId: teachers[1].id, action: 'ATTENDANCE_MARKED', details: 'Dr. Tayyaba marked attendance for BSSE-6B.' },
    ],
  });

  console.log('✅ Seeded: 1 Admin, 10 Teachers, 100 Students, 6 Courses, 6 Classes, 48 Sessions, 400+ Enrollments');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
