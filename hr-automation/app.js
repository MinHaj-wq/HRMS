// --- State & Mock Data ---
const state = {
    currentUser: null,
    currentView: 'loginView',
    requisitions: [
        {
            id: 'REQ-2026-001',
            title: 'Senior Frontend Engineer',
            department: 'Engineering',
            level: 'L3',
            budget: '$120,000 - $150,000',
            location: 'Remote',
            status: 'draft',
            createdAt: '2026-03-01',
            history: []
        },
        {
            id: 'REQ-2026-002',
            title: 'Marketing Director',
            department: 'Marketing',
            level: 'L4',
            budget: '$140,000 - $180,000',
            location: 'New York',
            status: 'pending', // Pending L1 Approval
            createdAt: '2026-03-04',
            history: [
                { step: 'Created', by: 'John Doe', date: '2026-03-04', status: 'done' }
            ]
        },
        {
            id: 'REQ-2026-003',
            title: 'Sales Associate',
            department: 'Sales',
            level: 'L1',
            budget: '$60,000 - $80,000',
            location: 'Chicago',
            status: 'active',
            createdAt: '2026-02-15',
            history: [
                { step: 'Created', by: 'Jane Smith', date: '2026-02-15', status: 'done' },
                { step: 'L1 Approved', by: 'Manager', date: '2026-02-16', status: 'done' },
                { step: 'HR Verified', by: 'HR Admin', date: '2026-02-17', status: 'done' }
            ]
        }
    ],
    candidates: [
        { id: 'C-001', name: 'Alice Walker', role: 'REQ-2026-003', status: 'applied', score: '85%' },
        { id: 'C-002', name: 'Bob Martin', role: 'REQ-2026-003', status: 'applied', score: '92%' },
        { id: 'C-003', name: 'Charlie Davis', role: 'REQ-2026-003', status: 'shortlisted', score: '95%' },
        { id: 'C-004', name: 'Diana Prince', role: 'REQ-2026-003', status: 'interview', score: '98%' }
    ],

    // --- Phase 2: Talent Management Data ---
    onboardingTasks: [
        { id: 'T-001', task: 'Sign Offer & NDA', dept: 'HR', status: 'done' },
        { id: 'T-002', task: 'Upload ID & Banking Info', dept: 'HR', status: 'pending' },
        { id: 'T-003', task: 'Receive Laptop', dept: 'IT', status: 'in-progress' }
    ],
    leaveBalances: [
        { type: 'Annual Leave', total: 20, used: 5, pending: 0 },
        { type: 'Sick Leave', total: 10, used: 2, pending: 0 },
        { type: 'Casual Leave', total: 5, used: 0, pending: 0 }
    ],
    leaveRequests: [
        { id: 'L-101', type: 'Annual', start: '2026-04-10', duration: '2 days', reason: 'Family Vacation', status: 'approved' },
        { id: 'L-102', type: 'Sick', start: '2026-03-05', duration: '1 day', reason: 'Fever', status: 'pending' } // Needs Manager Approval
    ],

    // --- Phase 3: Performance & Learning Data ---
    performanceGoals: [
        { id: 'G-101', desc: 'Complete Advanced JavaScript Course', category: 'Learning', target: '2026-06-30', progress: 50 },
        { id: 'G-102', desc: 'Deliver 3 Major Features', category: 'Delivery', target: '2026-09-30', progress: 33 },
        { id: 'G-103', desc: 'Improve Team Code Coverage by 10%', category: 'Quality', target: '2026-12-31', progress: 0 }
    ],
    teamAppraisals: [
        { emp: 'Alice Walker', role: 'Frontend Engineer', period: 'H1 2026', status: 'pending', id: 'A-201' },
        { emp: 'Bob Martin', role: 'Backend Engineer', period: 'H1 2026', status: 'completed', id: 'A-202' }
    ],
    lmsCourses: [
        { id: 'C-LMS-1', name: 'Information Security Training 2026', category: 'Compliance', duration: '1 Hr', assigned: true, status: 'in-progress', progress: 80 },
        { id: 'C-LMS-2', name: 'React Advanced Patterns', category: 'Technical', duration: '4 Hrs', assigned: true, status: 'pending', progress: 0 },
        { id: 'C-LMS-3', name: 'Effective Communication', category: 'Soft Skills', duration: '2 Hrs', assigned: false, status: 'catalog', progress: 0 },
        { id: 'C-LMS-4', name: 'Cloud Architecture Basics', category: 'Technical', duration: '3 Hrs', assigned: false, status: 'catalog', progress: 0 }
    ],

    // --- Phase 4: Help Desk & Admin Data ---
    helpdeskTickets: [
        { id: 'HD-1001', category: 'IT Support', desc: 'VPN not connecting', status: 'open', by: 'New Employee' },
        { id: 'HD-1002', category: 'Payroll', desc: 'Query regarding tax deduction', status: 'resolved', by: 'Alice Walker' }
    ],
    employeeDirectory: [
        { id: 'E-001', name: 'New Employee', dept: 'Engineering', role: 'Software Engineer', status: 'Active' },
        { id: 'E-002', name: 'Jane Smith', dept: 'HR', role: 'HR Manager', status: 'Active' },
        { id: 'E-003', name: 'Hiring Manager', dept: 'Engineering', role: 'Engineering Manager', status: 'Active' },
        { id: 'E-004', name: 'Alice Walker', dept: 'Engineering', role: 'Frontend Engineer', status: 'Active' },
        { id: 'E-005', name: 'Bob Martin', dept: 'Engineering', role: 'Backend Engineer', status: 'Active' }
    ]
};

const rolesConfig = {
    employee: {
        name: 'New Employee',
        icon: 'EMP',
        avatarColor: 'linear-gradient(135deg, #a855f7, #7e22ce)',
        nav: [
            { id: 'nav-onboarding', label: 'Onboarding Tasks', icon: 'fa-list-check', view: 'onboardingView' },
            { id: 'nav-leave', label: 'Leave Management', icon: 'fa-calendar-days', view: 'leaveView' },
            { id: 'nav-perf', label: 'My Goals', icon: 'fa-bullseye', view: 'performanceView' },
            { id: 'nav-lms', label: 'My Learning', icon: 'fa-graduation-cap', view: 'lmsView' },
            { id: 'nav-helpdesk', label: 'HR Help Desk', icon: 'fa-headset', view: 'helpdeskView' }
        ]
    },
    manager: {
        name: 'Hiring Manager',
        icon: 'JM',
        avatarColor: 'linear-gradient(135deg, #10b981, #059669)',
        nav: [
            { id: 'nav-dashboard', label: 'Dashboard', icon: 'fa-chart-pie', view: 'dashboardView' },
            { id: 'nav-create-req', label: 'Create Requisition', icon: 'fa-plus-circle', view: 'createReqView' },
            { id: 'nav-verifications', label: 'Document Verifications', icon: 'fa-file-signature', view: 'verificationView' },
            { id: 'nav-leave-apv', label: 'Leave Approvals', icon: 'fa-calendar-check', view: 'leaveView' },
            { id: 'nav-perf-mgr', label: 'Team Appraisals', icon: 'fa-star-half-stroke', view: 'performanceView' },
            { id: 'nav-lms-mgr', label: 'LMS Catalog', icon: 'fa-graduation-cap', view: 'lmsView' }
        ]
    },
    hr_head: {
        name: 'HR Head',
        icon: 'HR',
        avatarColor: 'linear-gradient(135deg, #f59e0b, #d97706)',
        nav: [
            { id: 'nav-dashboard', label: 'Dashboard', icon: 'fa-chart-pie', view: 'dashboardView' },
            { id: 'nav-ats', label: 'ATS Pipeline', icon: 'fa-users', view: 'atsView' },
            { id: 'nav-verifications-hr', label: 'Document Verifications', icon: 'fa-file-signature', view: 'verificationView' },
            { id: 'nav-perf-hr', label: 'All Appraisals', icon: 'fa-star-half-stroke', view: 'performanceView' },
            { id: 'nav-helpdesk-hr', label: 'Help Desk Admin', icon: 'fa-headset', view: 'helpdeskView' },
            { id: 'nav-admin', label: 'Data Admin', icon: 'fa-database', view: 'adminView' }
        ]
    },
    recruiter: {
        name: 'Recruiter',
        icon: 'RC',
        avatarColor: 'linear-gradient(135deg, #f59e0b, #d97706)',
        nav: [
            { id: 'nav-dashboard', label: 'Active Jobs', icon: 'fa-briefcase', view: 'dashboardView' },
            { id: 'nav-ats', label: 'ATS Pipeline', icon: 'fa-users-viewfinder', view: 'atsView' },
            { id: 'nav-verifications-rc', label: 'Document Verifications', icon: 'fa-file-signature', view: 'verificationView' }
        ]
    }
};

// --- DOM Elements ---
const DOM = {
    sidebar: document.getElementById('sidebar'),
    topbar: document.getElementById('topbar'),
    navLinks: document.getElementById('navLinks'),
    userName: document.getElementById('userNameDisplay'),
    userRole: document.getElementById('userRoleDisplay'),
    avatarIcon: document.getElementById('avatarIcon'),
    logoutBtn: document.getElementById('logoutBtn'),
    pageTitle: document.getElementById('pageTitle'),

    views: document.querySelectorAll('.view'),
    roleCards: document.querySelectorAll('.role-card'),

    // Components
    approvalsTable: document.querySelector('#approvalsTable tbody'),
    dashboardStats: document.getElementById('dashboardStats'),
    reqForm: document.getElementById('reqForm'),

    // Phase 2 Components
    onboardingTasksList: document.getElementById('onboardingTasksList'),
    leaveBalances: document.getElementById('leaveBalances'),
    leaveTable: document.querySelector('#leaveTable tbody'),
    leaveForm: document.getElementById('leaveForm'),

    // Phase 3 Components
    goalsTableBody: document.getElementById('goalsTableBody'),
    appraisalsTableBody: document.getElementById('appraisalsTableBody'),
    employeeGoalsPanel: document.getElementById('employeeGoalsPanel'),
    managerAppraisalsPanel: document.getElementById('managerAppraisalsPanel'),
    myCoursesGrid: document.getElementById('myCoursesGrid'),
    courseCatalogBody: document.getElementById('courseCatalogBody'),

    // Phase 4 Components
    ticketsTableBody: document.getElementById('ticketsTableBody'),
    directoryTableBody: document.getElementById('directoryTableBody'),
    ticketCategory: document.getElementById('ticketCategory'),
    ticketDesc: document.getElementById('ticketDesc'),
    ticketForm: document.getElementById('ticketForm'),

    // Toast
    toast: document.getElementById('toast'),
    toastMsg: document.querySelector('.toast-message')
};

// --- Initialization ---
function init() {
    bindEvents();
}

function bindEvents() {
    DOM.logoutBtn.addEventListener('click', logout);
    DOM.reqForm.addEventListener('submit', handleCreateRequisition);
    if (DOM.leaveForm) DOM.leaveForm.addEventListener('submit', handleApplyLeave);
}

// --- Auth & Navigation ---
function login(roleKey) {
    state.currentUser = roleKey;
    const roleData = rolesConfig[roleKey];

    // Update UI Profile
    DOM.userName.textContent = roleData.name;
    DOM.userRole.textContent = roleData.name;
    DOM.avatarIcon.textContent = roleData.icon;
    DOM.avatarIcon.style.background = roleData.avatarColor;

    // Build Navigation
    DOM.navLinks.innerHTML = '';
    roleData.nav.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = `nav-item ${index === 0 ? 'active' : ''}`;
        li.dataset.view = item.view;
        li.innerHTML = `<i class="fa-solid ${item.icon}"></i> <span>${item.label}</span>`;

        li.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            li.classList.add('active');
            switchView(item.view, item.label);
        });

        DOM.navLinks.appendChild(li);
    });

    // Reveal App Interface
    DOM.sidebar.classList.remove('hidden');
    DOM.topbar.classList.remove('hidden');

    // Go to first nav item
    switchView(roleData.nav[0].view, roleData.nav[0].label);
}

// --- View Management ---
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('loginBtn');

    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
    btn.disabled = true;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: email, password: password })
        });

        const data = await res.json();

        if (data.success) {
            rolesConfig[data.role].name = data.name;
            showToast(`Welcome back, ${data.name}!`);
            login(data.role);
        } else {
            showToast('Invalid credentials. Please try again.', 'error');
            btn.innerHTML = 'Sign In <i class="fa-solid fa-arrow-right ml-2"></i>';
            btn.disabled = false;
        }
    } catch (error) {
        console.error(error);
        showToast('Connection error. Please ensure backend is running.', 'error');
        btn.innerHTML = 'Sign In <i class="fa-solid fa-arrow-right ml-2"></i>';
        btn.disabled = false;
    }
}

function logout() {
    state.currentUser = null;
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    const btn = document.getElementById('loginBtn');
    if (btn) {
        btn.innerHTML = 'Sign In <i class="fa-solid fa-arrow-right ml-2"></i>';
        btn.disabled = false;
    }

    switchView('loginView');
    DOM.sidebar.classList.add('hidden');
    DOM.topbar.classList.add('hidden');
    // DOM.viewContainer.classList.add('center-view'); // This line was in the instruction but DOM.viewContainer is not defined in the provided content. Removing it to avoid errors.
    showToast('Logged out successfully');
}

function switchView(viewId, title = '') {
    DOM.views.forEach(v => {
        v.classList.add('hidden');
        v.classList.remove('active');
    });

    const target = document.getElementById(viewId);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
    }

    if (title) DOM.pageTitle.textContent = title;
    state.currentView = viewId;

    // View specific logic
    if (viewId === 'dashboardView') renderDashboard();
    if (viewId === 'atsView') renderATS();
    if (viewId === 'onboardingView') renderOnboarding();
    if (viewId === 'leaveView') renderLeave();
    if (viewId === 'performanceView') renderPerformance();
    if (viewId === 'lmsView') renderLMS();
    if (viewId === 'helpdeskView') renderHelpdesk();
    if (viewId === 'adminView') renderAdmin();
    if (viewId === 'verificationView') renderVerification();
}

// --- App Logic ---

function showToast(message, type = 'success') {
    DOM.toastMsg.textContent = message;
    DOM.toast.classList.remove('hidden');
    setTimeout(() => {
        DOM.toast.classList.add('hidden');
    }, 3000);
}

async function renderDashboard() {
    // Fetch from API
    try {
        const response = await fetch('/api/requisitions');
        if (!response.ok) throw new Error('Failed to fetch requisitions');
        const requisitions = await response.json();

        const cResponse = await fetch('/api/candidates');
        const candidates = cResponse.ok ? await cResponse.json() : [];

        // Generate Stats
        DOM.dashboardStats.innerHTML = `
            <div class="stat-card glass">
                <div class="stat-info">
                    <h3>${requisitions.length}</h3>
                    <p>Total Requisitions</p>
                </div>
                <div class="stat-icon text-primary"><i class="fa-solid fa-file-contract"></i></div>
            </div>
            <div class="stat-card glass">
                <div class="stat-info">
                    <h3>${requisitions.filter(r => r.status.toLowerCase().includes('pending')).length}</h3>
                    <p>Pending Approvals</p>
                </div>
                <div class="stat-icon text-warning"><i class="fa-solid fa-clock"></i></div>
            </div>
            <div class="stat-card glass">
                <div class="stat-info">
                    <h3>${candidates.length}</h3>
                    <p>Active Candidates</p>
                </div>
                <div class="stat-icon text-success"><i class="fa-solid fa-users"></i></div>
            </div>
        `;

        // Generate Table Data based on Role
        let tableData = [];
        if (state.currentUser === 'manager') {
            tableData = requisitions;
        } else if (state.currentUser === 'hr_head') {
            tableData = requisitions.filter(r => r.status.toLowerCase().includes('pending') || r.status.toLowerCase() === 'active');
        } else {
            tableData = requisitions.filter(r => r.status.toLowerCase() === 'active');
        }

        DOM.approvalsTable.innerHTML = '';
        if (tableData.length === 0) {
            DOM.approvalsTable.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">No records found.</td></tr>`;
            return;
        }

        tableData.forEach(req => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${req.id}</strong></td>
                <td>${req.title}</td>
                <td>${req.dept}</td>
                <td><span class="status-badge ${req.status.toLowerCase().replace(' ', '-')}">${req.status.toUpperCase()}</span></td>
                <td><button class="action-link" style="background:none;border:none" onclick="app.viewRequisition('${req.id}')">View Details</button></td>
            `;
            DOM.approvalsTable.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        showToast('Error loading dashboard data', 'error');
    }
}

async function handleCreateRequisition(e) {
    e.preventDefault();

    // First figure out the length by fetching
    const res = await fetch('/api/requisitions');
    const allReqs = await res.json();
    const newId = `REQ-2026-00${allReqs.length + 1}`;

    const newReq = {
        id: newId,
        title: document.getElementById('reqTitle').value,
        dept: document.getElementById('reqDept').value,
        grade: document.getElementById('reqGrade').value,
        status: 'Pending L1',
        postedDate: new Date().toISOString().split('T')[0]
    };

    try {
        await fetch('/api/requisitions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newReq)
        });
        showToast('Requisition Submitted for Approval!');
        DOM.reqForm.reset();

        // Navigate back to dashboard
        document.querySelector('.nav-item[data-view="dashboardView"]').click();
    } catch (e) {
        showToast('Error submitting requisition', 'error');
    }
}

async function viewRequisition(reqId) {
    try {
        const res = await fetch('/api/requisitions');
        const reqs = await res.json();
        const req = reqs.find(r => r.id === reqId);
        if (!req) return;

        // Populate Details
        document.getElementById('detailReqTitle').textContent = req.title;
        document.getElementById('detailReqId').textContent = `${req.id} • ${req.dept}`;

        const statusEl = document.getElementById('detailReqStatus');
        statusEl.className = `status-badge ${req.status.toLowerCase().replace(' ', '-')}`;
        statusEl.textContent = req.status.toUpperCase();

        document.getElementById('detailReqContent').innerHTML = `
            <div class="detail-item"><h4>Grade</h4><p>${req.grade}</p></div>
            <div class="detail-item"><h4>Posted Date</h4><p>${req.postedDate}</p></div>
            <div class="detail-item"><h4>Status</h4><p>${req.status}</p></div>
        `;

        // If pending, add approval steps dynamically
        const isApprover = (state.currentUser === 'hr_head' || state.currentUser === 'manager');
        const actionsEl = document.getElementById('approvalActions');

        let timelineHtml = `
            <div class="timeline-step">
                <div class="step-icon done"><i class="fa-solid fa-check"></i></div>
                <div class="step-content">
                    <h4>Created</h4>
                    <p>System • ${req.postedDate}</p>
                </div>
            </div>
        `;

        if (req.status.toLowerCase().includes('pending') || req.status.toLowerCase() === 'draft') {
            timelineHtml += `
                <div class="timeline-step">
                    <div class="step-icon pending"><i class="fa-solid fa-hourglass-half"></i></div>
                    <div class="step-content">
                        <h4>Pending Approval</h4>
                        <p>Current Step</p>
                    </div>
                </div>
            `;
            if (state.currentUser === 'hr_head') {
                actionsEl.style.display = 'flex';
            } else {
                actionsEl.style.display = 'none';
            }
        } else {
            actionsEl.style.display = 'none';
        }

        document.getElementById('approvalTimeline').innerHTML = timelineHtml;

        // Save current req id to state for processing
        state.activeReqId = req.id;

        switchView('reqDetailView', 'Requisition Details');
    } catch (e) {
        showToast('Error loading details', 'error');
    }
}

async function processApproval(action) {
    if (!state.activeReqId) return;

    const newStatus = action === 'approve' ? 'Active' : 'Rejected';

    try {
        await fetch(`/api/requisitions/${state.activeReqId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });

        showToast(`Requisition ${newStatus}!`);
        // Navigate back to dashboard
        document.querySelector('.nav-item[data-view="dashboardView"]').click();
    } catch (e) {
        showToast('Error processing approval', 'error');
    }
}

// --- Phase 2 Logic ---
async function renderOnboarding() {
    DOM.onboardingTasksList.innerHTML = '';

    try {
        const res = await fetch('/api/onboarding');
        const tasks = await res.json();

        let completed = 0;
        tasks.forEach(task => {
            if (task.status === 'done') completed++;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${task.task}</strong></td>
                <td>${task.dept}</td>
                <td><span class="status-badge ${task.status}">${task.status.toUpperCase()}</span></td>
                <td>
                    ${task.status === 'pending' ? '<button class="btn btn-primary" style="padding: 4px 10px; font-size: 0.8rem;" onclick="app.completeTask(\'' + task.id + '\', \'in-progress\')">Start</button>' :
                    (task.status === 'in-progress' ? '<button class="btn btn-success" style="padding: 4px 10px; font-size: 0.8rem;" onclick="app.completeTask(\'' + task.id + '\', \'done\')">Complete</button>' :
                        '<i class="fa-solid fa-check text-success"></i>')}
                </td>
            `;
            DOM.onboardingTasksList.appendChild(tr);
        });

        // Update progress bar dynamically
        const pct = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;
        document.querySelector('.progress-bar-fill').style.width = pct + '%';
        document.querySelector('.onboarding-progress p').textContent = `${completed} of ${tasks.length} tasks completed`;

        // Also fetch employee's uploaded documents
        const docsRes = await fetch(`/api/onboarding/docs?emp_name=${encodeURIComponent(rolesConfig[state.currentUser].name)}`);
        const docs = await docsRes.json();
        const myDocsList = document.getElementById('myDocsList');
        if (myDocsList) {
            myDocsList.innerHTML = '';
            docs.forEach(doc => {
                const tr = document.createElement('tr');
                let statusBadge = doc.status === 'Verified' ? 'approved' : (doc.status === 'Rejected' ? 'rejected' : 'pending');
                tr.innerHTML = `
                    <td><strong>${doc.doc_type}</strong></td>
                    <td><a href="${doc.file_url}" download="${doc.doc_type}_${doc.emp_name.replace(' ', '_')}" class="text-primary" style="text-decoration: underline;">Download File</a></td>
                    <td><span class="status-badge ${statusBadge}">${doc.status}</span></td>
                `;
                myDocsList.appendChild(tr);
            });
            if (docs.length === 0) {
                myDocsList.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--text-dim)">No documents submitted yet.</td></tr>`;
            }
        }
    } catch (e) {
        showToast('Error loading onboarding tasks', 'error');
    }
}

async function handleDocumentUpload(e) {
    e.preventDefault();
    const type = document.getElementById('docType').value;
    const fileInput = document.getElementById('docFile');
    const file = fileInput.files[0];
    const submitBtn = e.target.querySelector('button[type="submit"]');

    if (!file) {
        showToast('Please select a file to upload.', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Uploading...';

    const reader = new FileReader();
    reader.onload = async function () {
        const base64Data = reader.result;

        try {
            await fetch('/api/onboarding/docs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    emp_name: rolesConfig[state.currentUser].name,
                    doc_type: type,
                    file_url: base64Data
                })
            });
            showToast('Document uploaded successfully!');
            fileInput.value = '';
            renderOnboarding(); // refresh the list
        } catch (e) {
            showToast('Error uploading document', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Submit Document';
        }
    };
    reader.onerror = function () {
        showToast('Error reading the file', 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Document';
    };
    reader.readAsDataURL(file);
}

async function completeTask(taskId, newStatus) {
    try {
        await fetch(`/api/onboarding/${taskId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        showToast(`Task ${newStatus === 'in-progress' ? 'started' : 'completed'}!`);
        renderOnboarding();
    } catch (e) {
        showToast('Error updating task', 'error');
    }
}

async function renderLeave() {
    DOM.leaveBalances.innerHTML = '';

    try {
        const balRes = await fetch('/api/leave/balances');
        const balances = await balRes.json();

        const reqRes = await fetch('/api/leave/requests');
        const requests = await reqRes.json();

        // Balances
        balances.forEach(bal => {
            DOM.leaveBalances.innerHTML += `
                <div class="stat-card glass">
                    <div class="stat-info">
                        <h3>${bal.total - bal.used - bal.pending}</h3>
                        <p>${bal.type} Available</p>
                    </div>
                    <div class="stat-icon text-info"><i class="fa-solid fa-umbrella-beach"></i></div>
                </div>
            `;
        });

        // Hide Form for managers
        const formPanel = DOM.leaveForm.closest('.panel');
        const isManager = state.currentUser === 'manager' || state.currentUser === 'hr_head';
        const actionCol = document.querySelector('.action-col');

        if (isManager) {
            formPanel.style.display = 'none';
            if (actionCol) actionCol.classList.remove('hidden');
        } else {
            formPanel.style.display = 'block';
            if (actionCol) actionCol.classList.add('hidden');
        }

        // Leave History / Approvals Queue
        DOM.leaveTable.innerHTML = '';

        // If manager, only show pending approvals
        const leavesToShow = isManager ? requests.filter(l => l.status === 'pending') : requests;

        if (leavesToShow.length === 0) {
            DOM.leaveTable.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">No leave records found.</td></tr>`;
            return;
        }

        leavesToShow.forEach(req => {
            const tr = document.createElement('tr');
            let actionBtn = isManager ?
                `<button class="btn btn-success" style="padding: 4px 8px; font-size: 0.8rem;" onclick="app.approveLeave('${req.id}')">Approve</button>`
                : '';

            tr.innerHTML = `
                <td><strong>${req.type}</strong></td>
                <td>${req.days} Day(s) (${req.from_date})</td>
                <td>${req.status}</td>
                <td><span class="status-badge ${req.status}">${req.status.toUpperCase()}</span></td>
                <td class="${isManager ? '' : 'hidden'}">${actionBtn}</td>
            `;
            DOM.leaveTable.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        showToast('Error loading leave data', 'error');
    }
}

async function handleApplyLeave(e) {
    e.preventDefault();

    const type = document.getElementById('leaveType').value;
    const start = document.getElementById('leaveStart').value;

    const req = {
        type: type,
        from_date: start,
        to_date: start,
        days: 1, // Mocking 1 day calculation
        status: 'pending'
    };

    try {
        await fetch('/api/leave/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req)
        });
        showToast('Leave request submitted. Pending manager approval.');
        DOM.leaveForm.reset();
        renderLeave();
    } catch (e) {
        showToast('Error submitting leave request', 'error');
    }
}

async function approveLeave(leaveId) {
    try {
        await fetch(`/api/leave/approve/${leaveId}`, { method: 'PUT' });
        showToast('Leave request approved!');
        renderLeave();
    } catch (e) {
        showToast('Error approving leave', 'error');
    }
}

async function renderATS() {
    // Clear columns
    const cols = ['applied', 'shortlisted', 'interview', 'selected'];
    cols.forEach(c => {
        const colEl = document.querySelector(`#col-${c} .kanban-cards`);
        if (colEl) colEl.innerHTML = '';
        const countEl = document.querySelector(`#col-${c} .count`);
        if (countEl) countEl.textContent = '0';
    });

    try {
        const res = await fetch('/api/candidates');
        if (!res.ok) throw new Error('Failed to fetch candidates');
        const candidates = await res.json();

        // Render Cards
        candidates.forEach(cand => {
            const statusKey = cand.status.toLowerCase();
            const col = document.querySelector(`#col-${statusKey} .kanban-cards`);
            const countEl = document.querySelector(`#col-${statusKey} .count`);

            // Map our DB fields: (id, name, role, reqId, status)
            if (!col) return;

            countEl.textContent = parseInt(countEl.textContent) + 1;

            const card = document.createElement('div');
            card.className = 'k-card';
            card.innerHTML = `
                <h4>${cand.name}</h4>
                <p>Applied for: ${cand.role}</p>
                <div class="tags">
                    <span class="tag"><i class="fa-solid fa-bolt"></i> Ref: ${cand.reqId}</span>
                </div>
            `;
            col.appendChild(card);
        });
    } catch (e) {
        console.error(e);
        showToast('Error loading candidates', 'error');
    }
}

// --- Phase 3 Logic ---
async function renderPerformance() {
    const isManager = state.currentUser === 'manager' || state.currentUser === 'hr_head';

    try {
        if (isManager) {
            DOM.employeeGoalsPanel.style.display = 'none';
            DOM.managerAppraisalsPanel.style.display = 'block';

            const aRes = await fetch('/api/performance/appraisals');
            const appraisals = await aRes.json();

            DOM.appraisalsTableBody.innerHTML = '';
            appraisals.forEach(appr => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${appr.emp}</strong></td>
                    <td>${appr.role}</td>
                    <td>${appr.period}</td>
                    <td><span class="status-badge ${appr.status}">${appr.status.toUpperCase()}</span></td>
                    <td><button class="btn btn-secondary btn-sm">Review</button></td>
                `;
                DOM.appraisalsTableBody.appendChild(row);
            });
        } else {
            DOM.managerAppraisalsPanel.style.display = 'none';
            DOM.employeeGoalsPanel.style.display = 'block';

            const gRes = await fetch('/api/performance/goals');
            const goals = await gRes.json();

            DOM.goalsList.innerHTML = '';
            goals.forEach(goal => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <div style="flex:1;">
                        <span style="font-weight: 600; font-size: 0.95rem; display:block; margin-bottom: 2px;">${goal.desc}</span>
                        <span class="text-xs text-dim"><i class="fa-solid fa-tag"></i> ${goal.category} &nbsp; • &nbsp; <i class="fa-solid fa-bullseye"></i> Target: ${goal.target}</span>
                    </div>
                    <div style="width: 150px;">
                        <div class="progress-bar"><div class="progress-bar-fill" style="width: ${goal.progress}%;"></div></div>
                        <span style="font-size:0.75rem; color:var(--text-dim)">${goal.progress}% Complete</span>
                    </div>
                `;
                DOM.goalsList.appendChild(li);
            });
        }
    } catch (e) {
        showToast("Error loading performance data", "error");
    }
}

async function renderLMS() {
    DOM.myCoursesGrid.innerHTML = '';
    DOM.courseCatalogBody.innerHTML = '';

    try {
        const res = await fetch('/api/lms/courses');
        const courses = await res.json();

        // My Learning Filter
        const assignedCourses = courses.filter(c => c.assigned);
        assignedCourses.forEach(course => {
            const card = document.createElement('div');
            card.className = 'k-card';
            card.style.background = 'var(--panel-bg)';
            // ... omitting lengthy HTML wrapper block ...
            card.innerHTML = `
                <div style="display:flex; justify-content: space-between;">
                    <span class="text-xs text-dim">${course.category}</span>
                    <span class="text-xs text-primary"><i class="fa-regular fa-clock"></i> ${course.duration}</span>
                </div>
                <h4 style="margin: 10px 0; font-size: 1rem;">${course.name}</h4>
                <div class="progress-bar"><div class="progress-bar-fill" style="width: ${course.progress}%;"></div></div>
                <p style="font-size: 0.8rem; margin-top: 5px; color: var(--text-dim); text-align: right;">${course.progress}%</p>
                <button class="btn btn-primary btn-sm mt-2" onclick="app.showToast('Continuing course: ${course.name}')" style="width: 100%;">
                    ${course.progress === 0 ? 'Start Course' : 'Continue'}
                </button>
            `;
            DOM.myCoursesGrid.appendChild(card);
        });

        if (assignedCourses.length === 0) {
            DOM.myCoursesGrid.innerHTML = '<p class="text-dim">No courses assigned yet.</p>';
        }

        // Catalog
        const catalogCourses = courses.filter(c => !c.assigned);
        catalogCourses.forEach(course => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${course.name}</strong></td>
                <td>${course.category}</td>
                <td>${course.duration}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="app.enrollCourse('${course.id}')">Enroll</button>
                </td>
            `;
            DOM.courseCatalogBody.appendChild(row);
        });
    } catch (e) {
        showToast('Error loading courses', 'error');
    }
}

async function enrollCourse(courseId) {
    try {
        await fetch(`/api/lms/courses/${courseId}/enroll`, { method: 'PUT' });
        showToast(`Enrolled successfully.`);
        renderLMS();
    } catch (e) {
        showToast('Error enrolling in course', 'error');
    }
}

// --- Phase 4 Logic ---
async function renderHelpdesk() {
    DOM.ticketsTableBody.innerHTML = '';
    const isAdmin = state.currentUser === 'hr_head';

    // Show/hide admin action column
    const actionCols = document.querySelectorAll('#helpdeskView .admin-col');
    actionCols.forEach(col => isAdmin ? col.classList.remove('hidden') : col.classList.add('hidden'));

    try {
        const res = await fetch('/api/tickets');
        if (!res.ok) throw new Error('Failed to fetch tickets');
        const tickets = await res.json();

        let ticketsToShow = tickets;
        if (!isAdmin) {
            ticketsToShow = tickets.filter(t => t.by_user === rolesConfig[state.currentUser].name);
        }

        if (ticketsToShow.length === 0) {
            DOM.ticketsTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">No tickets found.</td></tr>`;
            return;
        }

        ticketsToShow.forEach(ticket => {
            const row = document.createElement('tr');
            let actionHTML = '';
            if (isAdmin && ticket.status === 'open') {
                actionHTML = `<td><button class="btn btn-secondary btn-sm" onclick="app.resolveTicket('${ticket.id}')">Resolve</button></td>`;
            } else if (isAdmin) {
                actionHTML = `<td><span class="text-dim">Done</span></td>`;
            }

            row.innerHTML = `
                <td><strong>${ticket.id}</strong><br><span class="text-xs text-dim">By: ${ticket.by_user}</span></td>
                <td>${ticket.category}</td>
                <td>${ticket.desc}</td>
                <td><span class="status-badge ${ticket.status === 'open' ? 'pending' : 'approved'}">${ticket.status.toUpperCase()}</span></td>
                ${actionHTML}
            `;
            DOM.ticketsTableBody.appendChild(row);
        });
    } catch (e) {
        console.error(e);
        showToast('Error loading tickets', 'error');
    }
}

async function submitTicket() {
    const cat = DOM.ticketCategory.value;
    const desc = DOM.ticketDesc.value;

    if (!desc.trim()) {
        showToast('Please provide an issue description.');
        return;
    }

    const newTicket = {
        category: cat,
        desc: desc,
        status: 'open',
        by_user: rolesConfig[state.currentUser].name
    };

    try {
        const res = await fetch('/api/tickets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTicket)
        });
        const data = await res.json();

        DOM.ticketDesc.value = '';
        DOM.ticketForm.classList.add('hidden');
        showToast(`Ticket ${data.id || 'submitted'} created successfully.`);
        renderHelpdesk();
    } catch (e) {
        console.error(e);
        showToast('Error submitting ticket', 'error');
    }
}

async function resolveTicket(ticketId) {
    try {
        await fetch(`/api/tickets/${ticketId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'resolved' })
        });
        showToast(`Ticket ${ticketId} resolved.`);
        renderHelpdesk();
    } catch (e) {
        console.error(e);
        showToast('Error resolving ticket', 'error');
    }
}

async function renderAdmin() {
    DOM.directoryTableBody.innerHTML = '';

    try {
        const res = await fetch('/api/directory');
        const directory = await res.json();

        directory.forEach(emp => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${emp.id}</strong></td>
                <td>
                    <div style="display:flex; align-items: center; gap: 10px;">
                        <div style="width: 30px; height: 30px; border-radius: 50%; background: var(--primary); display:grid; place-items:center; font-size: 0.7rem; font-weight: bold;">
                            ${emp.name.substring(0, 2).toUpperCase()}
                        </div>
                        ${emp.name}
                    </div>
                </td>
                <td>${emp.dept}</td>
                <td>${emp.role}</td>
                <td>
                    <button class="btn btn-secondary btn-sm" onclick="app.showToast('Opening profile for ${emp.name}')"><i class="fa-solid fa-pen"></i> Edit</button>
                </td>
            `;
            DOM.directoryTableBody.appendChild(row);
        });
    } catch (e) {
        showToast('Error loading directory or verifications', 'error');
    }
}

async function renderVerification() {
    try {
        const queueRes = await fetch('/api/onboarding/docs');
        const allDocs = await queueRes.json();

        let targetStatus = '';
        if (state.currentUser === 'recruiter') targetStatus = 'Pending Recruiter';
        if (state.currentUser === 'manager') targetStatus = 'Pending Manager';
        if (state.currentUser === 'hr_head') targetStatus = 'Pending HR';

        document.getElementById('verificationQueueDesc').innerHTML = `Reviewing documents at level: <strong>${targetStatus}</strong>`;

        let pendingDocs = [];
        // Prevent map error if allDocs is not an array (e.g., error response)
        if (Array.isArray(allDocs)) {
            pendingDocs = allDocs.filter(d => d.status === targetStatus);
            // Store globally so the modal can access the full object
            state.pendingVerifications = pendingDocs;
        }

        const queueBody = document.getElementById('verificationQueueBody');
        if (queueBody) {
            queueBody.innerHTML = '';
            pendingDocs.forEach(doc => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${doc.emp_name}</strong></td>
                    <td>${doc.doc_type}</td>
                    <td><a href="${doc.file_url}" download="${doc.doc_type}_${doc.emp_name.replace(/ /g, '_')}" class="text-primary" style="text-decoration: underline;">Download File</a></td>
                    <td><span class="status-badge pending">${doc.status}</span></td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="app.openVerificationModal('${doc.id}')"><i class="fa-solid fa-expand"></i> Review & Verify</button>
                    </td>
                `;
                queueBody.appendChild(tr);
            });
            if (pendingDocs.length === 0) {
                queueBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">Your queue is clear. No pending verifications at this level.</td></tr>`;
            }
        }
    } catch (e) {
        showToast('Error loading verifications', 'error');
    }
}

// Global variables for the currently reviewed doc
let currentlyReviewingDocId = null;

function openVerificationModal(docId) {
    const doc = state.pendingVerifications.find(d => d.id === docId);
    if (!doc) return;

    currentlyReviewingDocId = docId;

    // Set download link
    const downloadLink = document.getElementById('modalDocLink');
    downloadLink.href = doc.file_url;
    downloadLink.download = `${doc.doc_type}_${doc.emp_name.replace(/ /g, '_')}`;

    // Render dynamic form fields based on extracted JSON
    const formFieldsContainer = document.getElementById('dynamicFormFields');
    formFieldsContainer.innerHTML = '';

    let extractedData = {};
    try {
        if (doc.extracted_data) extractedData = JSON.parse(doc.extracted_data);
    } catch (e) {
        console.error("Failed to parse extracted data", e);
    }

    if (Object.keys(extractedData).length === 0) {
        formFieldsContainer.innerHTML = '<p class="text-dim">No auto-mapped fields available for this document.</p>';
    } else {
        for (const [key, value] of Object.entries(extractedData)) {
            const safeKey = key.replace(/[^a-zA-Z0-9]/g, '_');
            formFieldsContainer.innerHTML += `
                <div class="form-group">
                    <label>${key}</label>
                    <input type="text" id="mapped_${safeKey}" data-key="${key}" value="${value}" class="full-width">
                </div>
            `;
        }
    }

    // Show Modal
    document.getElementById('verificationModal').classList.remove('hidden');

    // Attach button listeners (safely remove old ones first)
    const approveBtn = document.getElementById('btnApproveModal');
    const rejectBtn = document.getElementById('btnRejectModal');

    // Replace nodes to clear previous listeners
    const newApproveBtn = approveBtn.cloneNode(true);
    const newRejectBtn = rejectBtn.cloneNode(true);
    approveBtn.parentNode.replaceChild(newApproveBtn, approveBtn);
    rejectBtn.parentNode.replaceChild(newRejectBtn, rejectBtn);

    newApproveBtn.addEventListener('click', () => submitVerificationModal('Approve'));
    newRejectBtn.addEventListener('click', () => submitVerificationModal('Reject'));
}

async function submitVerificationModal(action) {
    if (!currentlyReviewingDocId) return;

    let updatedData = {};
    const inputs = document.querySelectorAll('#dynamicFormFields input');
    inputs.forEach(input => {
        const originalKey = input.getAttribute('data-key');
        updatedData[originalKey] = input.value;
    });

    try {
        await fetch(`/api/onboarding/docs/${currentlyReviewingDocId}/verify`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: action,
                role: state.currentUser,
                extracted_data: updatedData
            })
        });
        showToast(`Document ${action}d successfully.`, action === 'Approve' ? 'success' : 'error');
        document.getElementById('verificationModal').classList.add('hidden');
        renderVerification(); // refresh queue
    } catch (e) {
        showToast('Error verifying document', 'error');
    }
}

async function exportVerificationReport() {
    try {
        const res = await fetch('/api/onboarding/report');
        const data = await res.json();

        if (data.length === 0) {
            showToast('No verified documents available to export.');
            return;
        }

        // Get all unique headers across all JSON records
        const headers = Array.from(new Set(data.flatMap(Object.keys)));

        // Map data to CSV rows
        const csvRows = [
            headers.join(','), // Header row
            ...data.map(row => headers.map(fieldName => `"${row[fieldName] || ''}"`).join(','))
        ];

        const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "Verified_Documents_Report.csv");
        document.body.appendChild(link); // Required for FF
        link.click();
        document.body.removeChild(link);

        showToast('Report exported successfully!');
    } catch (e) {
        showToast('Error exporting report', 'error');
    }
}

// Map globals for HTML onclick handlers
window.app = {
    handleLogin,
    logout,
    showDashboard: () => document.querySelector('.nav-item[data-view="dashboardView"]').click(),
    viewRequisition,
    processApproval,
    completeTask,
    approveLeave,
    showToast,
    enrollCourse,
    submitTicket,
    resolveTicket,
    handleDocumentUpload,
    openVerificationModal,
    exportVerificationReport
};

// Start
document.addEventListener('DOMContentLoaded', init);
