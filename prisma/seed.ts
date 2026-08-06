import { PrismaClient, Role, AccountStatus, AttendanceStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting full database seeding for GIFT University SAMS...');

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

  const defaultPasswordHash = await bcrypt.hash('password123', 10);
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const teacherPasswordHash = await bcrypt.hash('teacher123', 10);
  const studentPasswordHash = await bcrypt.hash('student123', 10);

  // 1. Create Admin User
  const adminUser = await prisma.user.create({
    data: {
      name: 'Dr. Usman Rasheed (Administrator)',
      email: 'admin@sams.edu',
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
      status: AccountStatus.ACTIVE,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    },
  });

  // 2. Create 5 Faculty Teachers
  const teacherDataList = [
    { name: 'Prof. Faizan Ahmad', email: 'teacher@sams.edu', pass: teacherPasswordHash, code: 'TCH-2024-001', dept: 'Computer Science', desig: 'Associate Professor', phone: '+92 300 1234567' },
    { name: 'Dr. Tayyaba Sana', email: 'tayyaba@sams.edu', pass: defaultPasswordHash, code: 'TCH-2024-002', dept: 'Software Engineering', desig: 'Assistant Professor', phone: '+92 300 7654321' },
    { name: 'Prof. Muhammad Tariq', email: 'tariq@sams.edu', pass: defaultPasswordHash, code: 'TCH-2024-003', dept: 'Computer Science', desig: 'Professor & HOD', phone: '+92 301 9876543' },
    { name: 'Dr. Ayesha Malik', email: 'ayesha@sams.edu', pass: defaultPasswordHash, code: 'TCH-2024-004', dept: 'Information Technology', desig: 'Assistant Professor', phone: '+92 302 4567890' },
    { name: 'Engr. Bilal Hassan', email: 'bilal@sams.edu', pass: defaultPasswordHash, code: 'TCH-2024-005', dept: 'Computer Science', desig: 'Lecturer', phone: '+92 303 1122334' },
  ];

  const teachers = [];
  for (const t of teacherDataList) {
    const createdTeacher = await prisma.user.create({
      data: {
        name: t.name,
        email: t.email,
        passwordHash: t.pass,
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
    teachers.push(createdTeacher);
  }

  // 3. Create Parent Account
  await prisma.user.create({
    data: {
      name: 'Nasir Mahmood (Parent)',
      email: 'parent@sams.edu',
      passwordHash: defaultPasswordHash,
      role: Role.PARENT,
      status: AccountStatus.ACTIVE,
    },
  });

  // 4. Create 55 Students
  const firstNames = ['Talha', 'Abu', 'Ali', 'Zainab', 'Hamza', 'Fatima', 'Usman', 'Sana', 'Omer', 'Maryam', 'Bilal', 'Hassan', 'Ayesha', 'Saad', 'Hira', 'Zain', 'Amna', 'Mustafa', 'Laiba', 'Shahzaib', 'Mahnoor', 'Ahmed', 'Iqra', 'Danial', 'Nimra', 'Asad', 'Farah', 'Haris', 'Khadija', 'Waqas', 'Anum', 'Taha', 'Rabia', 'Kashif', 'Sidra', 'Fahad', 'Saba', 'Adnan', 'Nida', 'Zohaib', 'Zunaira', 'Kamran', 'Mona', 'Moiz', 'Rimsha', 'Rehan', 'Sundas', 'Junaid', 'Bushra', 'Shoaib', 'Fariha', 'Noman', 'Kinza', 'Basit', 'Bisma'];
  const lastNames = ['Nasir', 'Huraira', 'Raza', 'Bibi', 'Shah', 'Zahra', 'Ali', 'Khan', 'Farooq', 'Tariq', 'Ahmed', 'Mehmood', 'Malik', 'Hussain', 'Zafar', 'Abbas', 'Sheikh', 'Qureshi', 'Iqbal', 'Chaudhry', 'Siddiqui', 'Akram', 'Mirza', 'Riaz', 'Nawaz', 'Ghaffar', 'Butt', 'Dar', 'Gill', 'Bajwa', 'Lodi', 'Bhatti'];

  const students = [];

  for (let i = 1; i <= 55; i++) {
    const fn = firstNames[(i - 1) % firstNames.length];
    const ln = lastNames[(i - 1) % lastNames.length];
    const fullName = i === 1 ? 'Talha Nasir' : `${fn} ${ln}`;
    const email = i === 1 ? 'student@sams.edu' : `student${i.toString().padStart(2, '0')}@sams.edu`;
    const rollCode = `STU-2024-${i.toString().padStart(3, '0')}`;
    const passHash = i === 1 ? studentPasswordHash : defaultPasswordHash;

    const createdStudent = await prisma.user.create({
      data: {
        name: fullName,
        email: email,
        passwordHash: passHash,
        role: Role.STUDENT,
        status: AccountStatus.ACTIVE,
        studentProfile: {
          create: {
            studentIdCode: rollCode,
            department: i % 2 === 0 ? 'Computer Science' : 'Software Engineering',
            semester: (i % 4) + 5, // Semesters 5, 6, 7, 8
            phone: `+92 321 ${Math.floor(1000000 + Math.random() * 9000000)}`,
            address: 'Gujranwala, Punjab, Pakistan',
            parentName: `${ln} Mahmood`,
            parentPhone: `+92 300 ${Math.floor(1000000 + Math.random() * 9000000)}`,
          },
        },
      },
      include: { studentProfile: true },
    });
    students.push(createdStudent);
  }

  // 5. Create Courses
  const courseCS = await prisma.course.create({
    data: {
      code: 'CS-301',
      name: 'Software Engineering',
      description: 'Principles of software architecture, requirements analysis, design patterns, and testing.',
      creditHours: 3,
      department: 'Computer Science',
    },
  });

  const courseDB = await prisma.course.create({
    data: {
      code: 'CS-305',
      name: 'Database Architecture & Systems',
      description: 'Relational database theory, SQL optimization, normalization, indexing, and Prisma ORM.',
      creditHours: 4,
      department: 'Computer Science',
    },
  });

  const courseAI = await prisma.course.create({
    data: {
      code: 'CS-401',
      name: 'Artificial Intelligence & Machine Learning',
      description: 'Neural networks, supervised learning, search algorithms, and intelligent agents.',
      creditHours: 3,
      department: 'Computer Science',
    },
  });

  const courseWeb = await prisma.course.create({
    data: {
      code: 'CS-204',
      name: 'Web Application Development',
      description: 'Full stack development with Next.js, React, Node.js, and TypeScript.',
      creditHours: 3,
      department: 'Software Engineering',
    },
  });

  // 6. Create Class Sections
  const class1 = await prisma.classSection.create({
    data: {
      name: 'BSCS-6A',
      courseId: courseCS.id,
      teacherId: teachers[0].teacherProfile!.id,
      academicYear: '2025-2026',
      semester: 6,
    },
  });

  const class2 = await prisma.classSection.create({
    data: {
      name: 'BSSE-6B',
      courseId: courseDB.id,
      teacherId: teachers[1].teacherProfile!.id,
      academicYear: '2025-2026',
      semester: 6,
    },
  });

  const class3 = await prisma.classSection.create({
    data: {
      name: 'BSAI-8A',
      courseId: courseAI.id,
      teacherId: teachers[2].teacherProfile!.id,
      academicYear: '2025-2026',
      semester: 8,
    },
  });

  const class4 = await prisma.classSection.create({
    data: {
      name: 'BSCS-4C',
      courseId: courseWeb.id,
      teacherId: teachers[3].teacherProfile!.id,
      academicYear: '2025-2026',
      semester: 4,
    },
  });

  // 7. Enroll All 55 Students across Class Sections
  const enrollmentsData: any[] = [];
  students.forEach((s, idx) => {
    const sId = s.studentProfile!.id;
    // Enroll in class 1
    enrollmentsData.push({ studentId: sId, classSectionId: class1.id });
    // Enroll in class 2 or 3
    if (idx % 2 === 0) {
      enrollmentsData.push({ studentId: sId, classSectionId: class2.id });
    } else {
      enrollmentsData.push({ studentId: sId, classSectionId: class3.id });
    }
  });

  await prisma.enrollment.createMany({
    data: enrollmentsData,
  });

  // 8. Create Historical Attendance Sessions & Records
  const topics = [
    'Introduction & Course Orientation',
    'SRS Requirements Analysis & Design Specs',
    'Database Schema Normalization & Indexing',
    'JWT Authentication & Edge Security Guard',
    'Prisma ORM Integration & Transaction Safety',
    'RESTful APIs & Next.js App Router Architecture',
  ];

  for (let d = 0; d < topics.length; d++) {
    const sessionDate = new Date();
    sessionDate.setDate(sessionDate.getDate() - (topics.length - d) * 2);

    const session = await prisma.attendanceSession.create({
      data: {
        classSectionId: class1.id,
        date: sessionDate,
        topic: topics[d],
        createdById: teachers[0].id,
      },
    });

    const recordsData = students.map((s, idx) => {
      // 90% Present, 7% Absent, 3% Leave
      let status: AttendanceStatus = AttendanceStatus.PRESENT;
      let remarks = 'Attended session on time';
      const rand = (idx + d * 7) % 10;
      if (rand === 8) {
        status = AttendanceStatus.ABSENT;
        remarks = 'Absent without notice';
      } else if (rand === 9) {
        status = AttendanceStatus.LEAVE;
        remarks = 'Leave request submitted';
      }

      return {
        attendanceSessionId: session.id,
        studentId: s.studentProfile!.id,
        status,
        remarks,
      };
    });

    await prisma.attendanceRecord.createMany({
      data: recordsData,
    });
  }

  // 9. Initial Activity Logs
  await prisma.activityLog.create({
    data: {
      userId: adminUser.id,
      action: 'SYSTEM_INITIALIZATION',
      details: 'Populated 5 Faculty Teachers, 55 Students, 4 Class Sections, and full attendance records.',
    },
  });

  console.log('✅ Database populated successfully with 5 Faculty Teachers & 55 Students!');
  console.log('🔑 Key Access Credentials:');
  console.log('   - Admin: admin@sams.edu / admin123');
  console.log('   - Teacher 1: teacher@sams.edu / teacher123');
  console.log('   - Teacher 2: tayyaba@sams.edu / password123');
  console.log('   - Teacher 3: tariq@sams.edu / password123');
  console.log('   - Teacher 4: ayesha@sams.edu / password123');
  console.log('   - Teacher 5: bilal@sams.edu / password123');
  console.log('   - Student 1: student@sams.edu / student123');
  console.log('   - Student 2..55: student02@sams.edu to student55@sams.edu / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
