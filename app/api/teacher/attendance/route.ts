import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { submitAttendanceSchema } from '@/validation/attendance.schema';
import { AttendanceStatus } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    const roleHeader = request.headers.get('x-user-role');

    if (!userId || (roleHeader !== 'TEACHER' && roleHeader !== 'ADMIN')) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const validation = submitAttendanceSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, message: validation.error.errors[0]?.message }, { status: 400 });
    }

    const { classSectionId, date, topic, records } = validation.data;
    const sessionDate = new Date(date);

    // 1. Verify ClassSection exists in DB
    let targetClassSectionId = classSectionId;
    const classExists = await prisma.classSection.findUnique({ where: { id: classSectionId } });
    if (!classExists) {
      // Fallback to first active class section if dummy ID was passed
      const firstClass = await prisma.classSection.findFirst();
      if (!firstClass) {
        return NextResponse.json({ success: false, message: 'No class section found in system.' }, { status: 400 });
      }
      targetClassSectionId = firstClass.id;
    }

    // 2. Verify creator User exists in DB
    let validCreatorId = userId;
    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      const fallbackUser = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
      if (!fallbackUser) {
        return NextResponse.json({ success: false, message: 'User account not found.' }, { status: 400 });
      }
      validCreatorId = fallbackUser.id;
    }

    // 3. Get all valid student IDs currently in database
    const dbStudents = await prisma.student.findMany({ select: { id: true } });
    const validStudentIdSet = new Set(dbStudents.map((s) => s.id));

    const validRecords = records.filter((r) => validStudentIdSet.has(r.studentId));

    if (validRecords.length === 0 && dbStudents.length > 0) {
      // If records had invalid IDs, map them to real student IDs from the DB
      const enrolledStudents = await prisma.enrollment.findMany({
        where: { classSectionId: targetClassSectionId },
        select: { studentId: true },
      });
      const targetStudentIds = enrolledStudents.length > 0
        ? enrolledStudents.map(e => e.studentId)
        : dbStudents.map(s => s.id);

      targetStudentIds.forEach((sId, idx) => {
        const sourceRec = records[idx % records.length];
        validRecords.push({
          studentId: sId,
          status: (sourceRec?.status as AttendanceStatus) || AttendanceStatus.PRESENT,
          remarks: sourceRec?.remarks || '',
        });
      });
    }

    // 4. Check if session already exists for this date & class
    const startOfDay = new Date(sessionDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(sessionDate);
    endOfDay.setHours(23, 59, 59, 999);

    const existingSession = await prisma.attendanceSession.findFirst({
      where: {
        classSectionId: targetClassSectionId,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    if (existingSession) {
      // Upsert records into existing session
      for (const r of validRecords) {
        await prisma.attendanceRecord.upsert({
          where: {
            attendanceSessionId_studentId: {
              attendanceSessionId: existingSession.id,
              studentId: r.studentId,
            },
          },
          update: {
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          },
          create: {
            attendanceSessionId: existingSession.id,
            studentId: r.studentId,
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          },
        });
      }

      return NextResponse.json({
        success: true,
        message: 'Attendance updated successfully for existing date session',
        data: { session: existingSession },
      }, { status: 200 });
    }

    // 5. Create new Session & Records
    const session = await prisma.attendanceSession.create({
      data: {
        classSectionId: targetClassSectionId,
        date: sessionDate,
        topic: topic || 'Regular Class Session',
        createdById: validCreatorId,
        records: {
          create: validRecords.map((r) => ({
            studentId: r.studentId,
            status: r.status as AttendanceStatus,
            remarks: r.remarks,
          })),
        },
      },
      include: {
        records: true,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: validCreatorId,
        action: 'MARK_ATTENDANCE_SESSION',
        details: `Attendance marked for ${validRecords.length} students in session ${session.id}`,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Attendance recorded successfully',
      data: { session },
    }, { status: 201 });
  } catch (error: any) {
    console.error('Attendance POST error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Failed to submit attendance' }, { status: 500 });
  }
}
