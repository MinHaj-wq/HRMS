const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static files from the current directory (frontend)
app.use(express.static(path.join(__dirname)));

// Initialize Database
const db = new sqlite3.Database('./hrms.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Initialize Tables
        db.serialize(() => {
            // Requisitions
            db.run(`CREATE TABLE IF NOT EXISTS requisitions (
                id TEXT PRIMARY KEY,
                title TEXT,
                dept TEXT,
                grade TEXT,
                status TEXT,
                postedDate TEXT
            )`);

            // Candidates
            db.run(`CREATE TABLE IF NOT EXISTS candidates (
                id TEXT PRIMARY KEY,
                name TEXT,
                role TEXT,
                reqId TEXT,
                status TEXT
            )`);

            // Leave Requests
            db.run(`CREATE TABLE IF NOT EXISTS leave_requests (
                id TEXT PRIMARY KEY,
                type TEXT,
                from_date TEXT,
                to_date TEXT,
                days INTEGER,
                status TEXT
            )`);

            // Help Desk Tickets
            db.run(`CREATE TABLE IF NOT EXISTS tickets (
                id TEXT PRIMARY KEY,
                category TEXT,
                desc TEXT,
                status TEXT,
                by_user TEXT
            )`);

            // Phase 6 Additional Tables

            // Onboarding Tasks
            db.run(`CREATE TABLE IF NOT EXISTS onboarding_tasks (
                id TEXT PRIMARY KEY,
                task TEXT,
                dept TEXT,
                status TEXT
            )`);

            // Leave Balances
            db.run(`CREATE TABLE IF NOT EXISTS leave_balances (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT,
                total INTEGER,
                used INTEGER,
                pending INTEGER,
                user TEXT
            )`);

            // Onboarding Documents
            db.run(`CREATE TABLE IF NOT EXISTS onboarding_documents (
                id TEXT PRIMARY KEY,
                emp_name TEXT,
                doc_type TEXT,
                file_url TEXT,
                status TEXT,
                extracted_data TEXT
            )`);

            // Performance Goals
            db.run(`CREATE TABLE IF NOT EXISTS performance_goals (
                id TEXT PRIMARY KEY,
                desc TEXT,
                category TEXT,
                target TEXT,
                progress INTEGER
            )`);

            // Team Appraisals
            db.run(`CREATE TABLE IF NOT EXISTS appraisals (
                id TEXT PRIMARY KEY,
                emp TEXT,
                role TEXT,
                period TEXT,
                status TEXT
            )`);

            // LMS Courses
            db.run(`CREATE TABLE IF NOT EXISTS lms_courses (
                id TEXT PRIMARY KEY,
                name TEXT,
                category TEXT,
                duration TEXT,
                assigned BOOLEAN,
                status TEXT,
                progress INTEGER
            )`);

            // Employee Directory
            db.run(`CREATE TABLE IF NOT EXISTS employee_directory (
                id TEXT PRIMARY KEY,
                name TEXT,
                dept TEXT,
                role TEXT,
                status TEXT
            )`);

            // Users (Authentication)
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password TEXT,
                role TEXT,
                name TEXT
            )`);

            // Seed Data if Requisitions table is empty
            db.get("SELECT COUNT(*) as count FROM requisitions", (err, row) => {
                if (row.count === 0) {
                    const reqInsert = db.prepare("INSERT INTO requisitions VALUES (?, ?, ?, ?, ?, ?)");
                    reqInsert.run("REQ-001", "Senior Frontend Engineer", "Engineering", "L4", "Active", "2026-03-01");
                    reqInsert.run("REQ-002", "HR Manager", "Human Resources", "L5", "Pending L2", "-");
                    reqInsert.run("REQ-003", "Backend Developer", "Engineering", "L3", "Draft", "-");
                    reqInsert.finalize();

                    const candInsert = db.prepare("INSERT INTO candidates VALUES (?, ?, ?, ?, ?)");
                    candInsert.run("C-001", "John Doe", "Frontend", "REQ-001", "Applied");
                    candInsert.run("C-002", "Jane Smith", "Frontend", "REQ-001", "Shortlisted");
                    candInsert.run("C-003", "Bob Wilson", "Frontend", "REQ-001", "Selected");
                    candInsert.finalize();

                    const ticketInsert = db.prepare("INSERT INTO tickets VALUES (?, ?, ?, ?, ?)");
                    ticketInsert.run("HD-1001", "IT Support", "VPN not connecting", "open", "New Employee");
                    ticketInsert.run("HD-1002", "Payroll", "Query regarding tax deduction", "resolved", "Alice Walker");
                    ticketInsert.finalize();

                    // Seed Phase 6 Data
                    const onboardInsert = db.prepare("INSERT INTO onboarding_tasks VALUES (?, ?, ?, ?)");
                    onboardInsert.run("T-001", "Sign Offer & NDA", "HR", "done");
                    onboardInsert.run("T-002", "Upload ID & Banking Info", "HR", "pending");
                    onboardInsert.run("T-003", "Receive Laptop", "IT", "in-progress");
                    onboardInsert.finalize();

                    const balInsert = db.prepare("INSERT INTO leave_balances (type, total, used, pending, user) VALUES (?, ?, ?, ?, ?)");
                    balInsert.run("Annual Leave", 20, 5, 0, "Alice Walker");
                    balInsert.run("Sick Leave", 10, 2, 0, "Alice Walker");
                    balInsert.run("Casual Leave", 5, 0, 0, "Alice Walker");
                    balInsert.finalize();

                    const leaveInsert = db.prepare("INSERT INTO leave_requests VALUES (?, ?, ?, ?, ?, ?)");
                    leaveInsert.run("L-101", "Annual Leave", "2026-04-10", "2026-04-11", 2, "approved");
                    leaveInsert.run("L-102", "Sick Leave", "2026-03-05", "2026-03-05", 1, "pending");
                    leaveInsert.finalize();

                    const goalInsert = db.prepare("INSERT INTO performance_goals VALUES (?, ?, ?, ?, ?)");
                    goalInsert.run("G-101", "Complete Advanced JavaScript Course", "Learning", "2026-06-30", 50);
                    goalInsert.run("G-102", "Deliver 3 Major Features", "Delivery", "2026-09-30", 33);
                    goalInsert.run("G-103", "Improve Team Code Coverage by 10%", "Quality", "2026-12-31", 0);
                    goalInsert.finalize();

                    const apprInsert = db.prepare("INSERT INTO appraisals VALUES (?, ?, ?, ?, ?)");
                    apprInsert.run("A-201", "Alice Walker", "Frontend Engineer", "H1 2026", "pending");
                    apprInsert.run("A-202", "Bob Martin", "Backend Engineer", "H1 2026", "completed");
                    apprInsert.finalize();

                    const lmsInsert = db.prepare("INSERT INTO lms_courses VALUES (?, ?, ?, ?, ?, ?, ?)");
                    lmsInsert.run("C-LMS-1", "Information Security Training 2026", "Compliance", "1 Hr", true, "in-progress", 80);
                    lmsInsert.run("C-LMS-2", "POSH Awareness", "Compliance", "45 Mins", true, "completed", 100);
                    lmsInsert.run("C-LMS-3", "Kubernetes for Beginners", "Technical", "4 Hrs", false, "not-started", 0);
                    lmsInsert.run("C-LMS-4", "Leadership Communication", "Soft Skills", "2 Hrs", false, "not-started", 0);
                    lmsInsert.run("C-LMS-5", "Advanced React Patterns", "Technical", "3.5 Hrs", false, "not-started", 0);
                    lmsInsert.finalize();

                    const dirInsert = db.prepare("INSERT INTO employee_directory VALUES (?, ?, ?, ?, ?)");
                    dirInsert.run("E-001", "Alice Walker", "Engineering", "Frontend Engineer", "Active");
                    dirInsert.run("E-002", "Bob Martin", "Engineering", "Backend Engineer", "Active");
                    dirInsert.run("E-003", "Carol White", "Human Resources", "HR Manager", "Active");
                    dirInsert.run("E-004", "David Brown", "Sales", "Sales Executive", "On Leave");
                    dirInsert.run("E-005", "Eve Davis", "Marketing", "Marketing Director", "Active");
                    dirInsert.finalize();

                    console.log('Database seeded with initial data including Phase 6 sets.');
                }
            });

            // Always ensure users are seeded if empty
            db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
                if (row && row.count === 0) {
                    const userInsert = db.prepare("INSERT INTO users (username, password, role, name) VALUES (?, ?, ?, ?)");
                    userInsert.run("employee@hr.local", "password123", "employee", "New Employee");
                    userInsert.run("manager@hr.local", "password123", "manager", "Hiring Manager");
                    userInsert.run("hr@hr.local", "password123", "hr_head", "HR Head");
                    userInsert.run("recruiter@hr.local", "password123", "recruiter", "Recruiter");
                    userInsert.finalize();
                    console.log('Users seeded for authentication.');
                }
            });
        });
    }
});

// --- API Endpoints ---

// 0. Authentication API
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    db.get("SELECT role, name FROM users WHERE username = ? AND password = ?", [username, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
            // Success
            res.json({ success: true, role: row.role, name: row.name });
        } else {
            // Failure
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }
    });
});

// 1. Requisitions API
app.get('/api/requisitions', (req, res) => {
    db.all("SELECT * FROM requisitions", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/requisitions', (req, res) => {
    const { id, title, dept, grade, status, postedDate } = req.body;
    db.run(
        "INSERT INTO requisitions (id, title, dept, grade, status, postedDate) VALUES (?, ?, ?, ?, ?, ?)",
        [id, title, dept, grade, status, postedDate],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Requisition created dynamically." });
        }
    );
});

app.put('/api/requisitions/:id', (req, res) => {
    const { status } = req.body;
    db.run(
        "UPDATE requisitions SET status = ? WHERE id = ?",
        [status, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Status updated" });
        }
    );
});

// 2. Candidates API
app.get('/api/candidates', (req, res) => {
    db.all("SELECT * FROM candidates", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/candidates/:id', (req, res) => {
    const { status } = req.body;
    db.run(
        "UPDATE candidates SET status = ? WHERE id = ?",
        [status, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Candidate status updated" });
        }
    );
});

// 3. Tickets API
app.get('/api/tickets', (req, res) => {
    db.all("SELECT * FROM tickets ORDER BY id DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/tickets', (req, res) => {
    const { category, desc, status, by_user } = req.body;
    db.get("SELECT COUNT(*) as count FROM tickets", (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        const newId = `HD-100${row.count + 1}`;
        db.run(
            "INSERT INTO tickets (id, category, desc, status, by_user) VALUES (?, ?, ?, ?, ?)",
            [newId, category, desc, status, by_user],
            function (err) {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: "Ticket created", id: newId });
            }
        );
    });
});

app.put('/api/tickets/:id', (req, res) => {
    const { status } = req.body;
    db.run(
        "UPDATE tickets SET status = ? WHERE id = ?",
        [status, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Ticket updated" });
        }
    );
});

// --- Phase 6 API Endpoints ---

// 4. Onboarding API
app.get('/api/onboarding', (req, res) => {
    db.all("SELECT * FROM onboarding_tasks", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/onboarding/:id', (req, res) => {
    const { status } = req.body;
    db.run(
        "UPDATE onboarding_tasks SET status = ? WHERE id = ?",
        [status, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Task status updated" });
        }
    );
});

// Onboarding Documents
app.post('/api/onboarding/docs', (req, res) => {
    const { emp_name, doc_type, file_url } = req.body;
    db.get("SELECT COUNT(*) as count FROM onboarding_documents", (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        const newId = `DOC-${1000 + row.count + 1}`;

        // Simulating Document AI Extraction Mapping
        let mockExtraction = {};
        if (doc_type === 'Resume') mockExtraction = { "Years Experience": "5", "Key Skills": "JavaScript, Node", "Education Level": "Bachelors" };
        else if (doc_type === 'Degree Certificate') mockExtraction = { "University": "State University", "Graduation Year": "2021", "GPA": "3.8" };
        else mockExtraction = { "Document Subject": "General", "Issuing Body": "HR" };

        db.run(
            "INSERT INTO onboarding_documents (id, emp_name, doc_type, file_url, status, extracted_data) VALUES (?, ?, ?, ?, ?, ?)",
            [newId, emp_name, doc_type, file_url, 'Pending Recruiter', JSON.stringify(mockExtraction)],
            function (err) {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: "Document uploaded successfully", id: newId });
            }
        );
    });
});

app.get('/api/onboarding/docs', (req, res) => {
    // Optionally filter by emp_name if provided in query ?emp_name=Alice
    let query = "SELECT * FROM onboarding_documents";
    let params = [];
    if (req.query.emp_name) {
        query += " WHERE emp_name = ?";
        params.push(req.query.emp_name);
    }
    db.all(query, params, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/onboarding/docs/:id/verify', (req, res) => {
    const { action, role, extracted_data } = req.body; // Expects action='Approve'|'Reject', role='recruiter'|'manager'|'hr_head'

    if (action === 'Reject') {
        db.run("UPDATE onboarding_documents SET status = 'Rejected' WHERE id = ?", [req.params.id], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            return res.json({ message: "Document Rejected" });
        });
        return;
    }

    // Determine next state based on current role approval
    let nextStatus = '';
    if (role === 'recruiter') nextStatus = 'Pending Manager';
    else if (role === 'manager') nextStatus = 'Pending HR';
    else if (role === 'hr_head') nextStatus = 'Verified';
    else return res.status(403).json({ error: "Unauthorized role for verification" });

    db.run(
        "UPDATE onboarding_documents SET status = ?, extracted_data = ? WHERE id = ?",
        [nextStatus, JSON.stringify(extracted_data || {}), req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: `Document advanced to ${nextStatus}` });
        }
    );
});

app.get('/api/onboarding/report', (req, res) => {
    db.all("SELECT id, emp_name, doc_type, status, extracted_data FROM onboarding_documents WHERE status = 'Verified'", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });

        const reportData = rows.map(r => ({
            "Doc ID": r.id,
            "Employee": r.emp_name,
            "Document Type": r.doc_type,
            "Status": r.status,
            ...JSON.parse(r.extracted_data || "{}")
        }));
        res.json(reportData);
    });
});

// 5. Leave API
app.get('/api/leave/balances', (req, res) => {
    db.all("SELECT * FROM leave_balances", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.get('/api/leave/requests', (req, res) => {
    db.all("SELECT * FROM leave_requests", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/leave/requests', (req, res) => {
    const { type, from_date, to_date, days, status } = req.body;
    db.get("SELECT COUNT(*) as count FROM leave_requests", (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        const newId = `L-${100 + row.count + 1}`;
        db.run(
            "INSERT INTO leave_requests (id, type, from_date, to_date, days, status) VALUES (?, ?, ?, ?, ?, ?)",
            [newId, type, from_date, to_date, days, status],
            function (err) {
                if (err) return res.status(500).json({ error: err.message });
                // Also update pending balance
                db.run("UPDATE leave_balances SET pending = pending + ? WHERE type = ?", [days, type]);
                res.json({ message: "Leave requested", id: newId });
            }
        );
    });
});

app.put('/api/leave/approve/:id', (req, res) => {
    // Basic mock approval mechanics
    db.get("SELECT * FROM leave_requests WHERE id = ?", [req.params.id], (err, row) => {
        if (err || !row) return res.status(500).json({ error: "Not found" });

        db.run("UPDATE leave_requests SET status = 'approved' WHERE id = ?", [req.params.id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            db.run("UPDATE leave_balances SET pending = pending - ?, used = used + ? WHERE type = ?", [row.days, row.days, row.type]);
            res.json({ message: "Leave approved" });
        });
    });
});

// 6. Performance & Appraisals API
app.get('/api/performance/goals', (req, res) => {
    db.all("SELECT * FROM performance_goals", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.get('/api/performance/appraisals', (req, res) => {
    db.all("SELECT * FROM appraisals", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// 7. LMS API
app.get('/api/lms/courses', (req, res) => {
    db.all("SELECT * FROM lms_courses", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/lms/courses/:id/enroll', (req, res) => {
    db.run(
        "UPDATE lms_courses SET assigned = 1, status = 'in-progress' WHERE id = ?",
        [req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Enrolled in course" });
        }
    );
});

// 8. Directory API
app.get('/api/directory', (req, res) => {
    db.all("SELECT * FROM employee_directory", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Route to serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
