import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    system: 'Student Attendance Management System (SAMS)',
    version: '1.0.0-foundation',
  });
}
