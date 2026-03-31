# HR Automation v1.0.0 Release Notes

Welcome to the HR Automation platform! This release introduces a comprehensive suite of HR tools featuring a polished, modern corporate aesthetic. The system supports full end-to-end functionality spanning 7 integrated modules powered by a Node.js backend and SQLite database.

## Key Features

- **Authentication & RBAC:** Secure backend-authenticated login directing users to customized, role-specific dashboards.
- **Talent Acquisition (ATS):** Create job requisitions, track multi-level approval workflows, and manage candidate pipelines via a Kanban-style board.
- **Employee Lifecycle (Onboarding/Offboarding):** Digital checklists for new hires, status tracking for cross-departmental tasks (IT, HR), and clearance management.
- **Time & Attendance (Leave Management):** Real-time leave balance tracking, request submissions, and a dedicated approval queue for managers.
- **Performance Management:** Employee goal setting (Key Result Areas) and manager-led performance appraisals.
- **Learning Management System (LMS):** Access a catalog of e-learning modules, enroll in courses, and monitor certification progress.
- **HR Help Desk:** Internal ticketing system for employees to raise and track IT, Payroll, and HR policy queries with SLA tracking.
- **Data Administration:** Searchable employee directory and infrastructure for organization-wide settings.

---

## Demo Accounts & Credentials

The SQLite database has been seeded with initial data to let you evaluate the platform from various perspectives. 

Please use the following credentials to access the different functional views on the login page:

| Role | Name | Email Address | Password |
| :--- | :--- | :--- | :--- |
| **Employee** | New Employee | `employee@hr.local` | `password123` |
| **Manager** | Hiring Manager | `manager@hr.local` | `password123` |
| **HR Head** | HR Admin | `hr@hr.local` | `password123` |
| **Recruiter** | Recruiter | `recruiter@hr.local` | `password123` |

---

## Getting Started

1. Ensure you have Node.js installed on your system.
2. In the project directory, install dependencies using `npm install express cors sqlite3` (if not already installed).
3. Start the application backend by running: `node server.js`
4. The database (`hrms.db`) will auto-initialize and seed itself on the first run.
5. Open your web browser and navigate to: `http://localhost:3000`
