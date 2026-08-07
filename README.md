# 🎓 Student Attendance Management System (SAMS)
### GIFT University Gujranwala • 1st Year Software Engineering (SE) Semester Project

> 💡 **Project Overview**: This application was designed, architected, and built as my **1st Year Software Engineering (SE) Semester Project** at **GIFT University Gujranwala**. It is a full-stack, enterprise-grade Student Attendance Management System (SAMS) crafted to digitize campus attendance tracking, streamline faculty workflows, empower students with real-time percentage monitoring, and allow parents to track academic consistency.

---

## 🌟 Key Features & Highlights

- **🎨 GIFT University Custom Landing Page**:
  - Full-screen custom background (`gift_image.png`) with a transparent animated vector button featuring yellow hover effects.
  - Upper-right 3-line hamburger menu drawer providing 1-click navigation to every page in the application.
  - Quick Role Selection Modal for direct portal access.

- **⚡ Modern Blue Contrast Dashboard Architecture**:
  - High text contrast (`text-slate-900` & `text-slate-800`) on soft light backgrounds (`#f8fafc`).
  - Ultra-compact, low-clutter high-density tables and visual campus cover cards (`campus_header.jpg`).

- **📋 Fast Inline Checkbox Attendance Marking**:
  - Redesigned teacher attendance marking sheet featuring 3 inline status checkboxes (`[ ] Present`, `[ ] Absent`, `[ ] Leave`) per student row.
  - 1-click **Mark All Present** and **Mark All Absent** mass toggles for fast classroom marking.

- **🔐 Strict Role-Based Access Control (RBAC)**:
  - 4 Tier Authorization Matrix (Administrator, Teacher, Student, Parent) protected via JWT HTTP-only cookie middleware.
  - 1-Click instant demo logins for seamless Vercel live testing.

- **📊 Comprehensive University Reports & PDF Exports**:
  - Course-wise, student-wise, and date-range attendance reports with real-time percentage calculations and PDF/CSV downloads.

---

## 🔑 1-Click Seeded Test Accounts

| Portal | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@sams.edu` | `admin123` | Full system control, users, courses, class sections, system reports |
| **Faculty Teacher 1** | `teacher@sams.edu` | `teacher123` | Mark daily attendance, update records, search students, export PDFs |
| **Faculty Teacher 2** | `tayyaba@sams.edu` | `password123` | Software Engineering faculty workspace & reports |
| **Student** | `student@sams.edu` | `student123` | Real-time attendance %, session history, profile details |
| **Parent** | `parent@sams.edu` | `password123` | Child academic attendance percentage & summary monitoring |

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) & Vanilla CSS Design Tokens
- **Database & ORM**: [Prisma ORM](https://www.prisma.io/) with SQLite
- **Authentication**: JWT Cookies & Bcryptjs Password Hashing
- **Icons & UI**: [Lucide React](https://lucide.dev/) & Styled Components
- **State & Data Fetching**: [TanStack React Query v5](https://tanstack.com/query)

---

## 🚀 Quickstart Local Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/usmanrasheeddev/student-management-system.git
   cd student-management-system
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up Database & Seed Test Data**:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

4. **Launch Local Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Vercel Deployment Instructions

1. Connect the GitHub repository to [Vercel](https://vercel.com).
2. Set Environment Variable:
   - `JWT_SECRET` = `super-secret-jwt-key-for-sams-gift-university`
3. Click **Deploy**. Vercel will automatically build the Next.js production bundle.

---

## 📜 Academic Project Notice

*Developed as a **1st Year Software Engineering (SE) Semester Project** for GIFT University Gujranwala.*  
*Created by **Usman Rasheed**.*
