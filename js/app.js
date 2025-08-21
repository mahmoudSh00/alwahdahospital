// بيانات النظام
const systemData = {
    currentUser: 'amod',
    defaultPassword: '1997200455',
    patients: [],
    queue: [],
    departments: [
        { id: 'emergency', name: 'الطوارئ', icon: 'fa-ambulance', patients: 12, color: '#e74c3c' },
        { id: 'internal', name: 'الباطنة', icon: 'fa-heartbeat', patients: 8, color: '#3498db' },
        { id: 'surgery', name: 'الجراحة', icon: 'fa-cut', patients: 5, color: '#9b59b6' },
        { id: 'pediatrics', name: 'الأطفال', icon: 'fa-baby', patients: 15, color: '#f39c12' },
        { id: 'cardiology', name: 'القلب', icon: 'fa-heart', patients: 6, color: '#e91e63' },
        { id: 'orthopedics', name: 'العظام', icon: 'fa-bone', patients: 9, color: '#795548' },
        { id: 'neurology', name: 'الأعصاب', icon: 'fa-brain', patients: 4, color: '#607d8b' },
        { id: 'dermatology', name: 'الجلدية', icon: 'fa-hand-paper', patients: 7, color: '#ff5722' }
    ],
    users: [
        { username: 'amod', fullName: 'أحمد محمود', role: 'مدير النظام', lastLogin: '2024-01-15 09:30', status: 'متصل' },
        { username: 'doctor1', fullName: 'د. سارة أحمد', role: 'طبيب', lastLogin: '2024-01-15 08:15', status: 'متصل' },
        { username: 'nurse1', fullName: 'فاطمة علي', role: 'ممرضة', lastLogin: '2024-01-15 07:45', status: 'غير متصل' },
        { username: 'reception1', fullName: 'محمد حسن', role: 'استقبال', lastLogin: '2024-01-15 09:00', status: 'متصل' },
        { username: 'doctor2', fullName: 'د. خالد عمر', role: 'طبيب', lastLogin: '2024-01-16 10:15', status: 'متصل' },
        { username: 'nurse2', fullName: 'زينب محمد', role: 'ممرضة', lastLogin: '2024-01-16 08:30', status: 'متصل' },
        { username: 'admin1', fullName: 'عمر علي', role: 'مدير', lastLogin: '2024-01-16 09:45', status: 'غير متصل' },
        { username: 'lab1', fullName: 'محمد سعيد', role: 'مختبر', lastLogin: '2024-01-16 11:20', status: 'متصل' },
        { username: 'pharm1', fullName: 'ليلى أحمد', role: 'صيدلية', lastLogin: '2024-01-16 10:45', status: 'متصل' }
    ],
    connectedDevices: [
        { name: 'جهاز الاستقبال الرئيسي', ip: '192.168.1.10', status: 'متصل', type: 'computer' },
        { name: 'طابعة الاستقبال', ip: '192.168.1.15', status: 'متصل', type: 'printer' },
        { name: 'جهاز الطوارئ', ip: '192.168.1.20', status: 'متصل', type: 'computer' },
        { name: 'طابعة الطوارئ', ip: '192.168.1.25', status: 'تحذير', type: 'printer' },
        { name: 'خادم قاعدة البيانات', ip: '192.168.1.5', status: 'متصل', type: 'server' }
    ],
    // بيانات المختبر
    labTests: [],
    // بيانات الصيدلية
    medicines: [],
    prescriptions: [],
    // بيانات السكن
    locations: [
        { id: 'center', name: 'وسط المدينة', count: 45 },
        { id: 'north', name: 'شمال المدينة', count: 32 },
        { id: 'south', name: 'جنوب المدينة', count: 28 },
        { id: 'east', name: 'شرق المدينة', count: 18 },
        { id: 'west', name: 'غرب المدينة', count: 22 },
        { id: 'rural', name: 'المناطق الريفية', count: 15 }
    ]
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    updateClock();
    setInterval(updateClock, 1000);
    
    // تسجيل الدخول
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // تحديث التاريخ والوقت في الشريط العلوي
    setInterval(updateHeaderDateTime, 1000);
    
    // تحميل البيانات الأولية
    loadInitialData();
    
    // تهيئة التقويم الميلادي
    updateGregorianDate();
    setInterval(updateGregorianDate, 60000); // تحديث كل دقيقة
    
    // تهيئة مربع الاختيار لتأكيد الحذف
    const confirmDeleteCheckbox = document.getElementById('confirmDeleteCheckbox');
    if (confirmDeleteCheckbox) {
        confirmDeleteCheckbox.addEventListener('change', function() {
            document.getElementById('bulkDeleteButton').disabled = !this.checked;
        });
    }
    
    // تحديث عدادات الإعدادات
    updateSettingsCounters();
});

// تهيئة التطبيق
function initializeApp() {
    // إخفاء جميع الأقسام عدا لوحة التحكم
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        if (section.id !== 'dashboard') {
            section.classList.add('d-none');
        }
    });
    
    // تحديث الإحصائيات
    updateDashboardStats();
    
    // إنشاء الرسوم البيانية
    createCharts();
}

// تحديث الساعة
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // تحديث عقارب الساعة
    const hourHand = document.querySelector('.hour-hand');
    const minuteHand = document.querySelector('.minute-hand');
    const secondHand = document.querySelector('.second-hand');
    
    if (hourHand && minuteHand && secondHand) {
        const hourDegree = (hours % 12) * 30 + minutes * 0.5;
        const minuteDegree = minutes * 6;
        const secondDegree = seconds * 6;
        
        hourHand.style.transform = `rotate(${hourDegree}deg)`;
        minuteHand.style.transform = `rotate(${minuteDegree}deg)`;
        secondHand.style.transform = `rotate(${secondDegree}deg)`;
    }
    
    // تحديث الوقت الرقمي
    const digitalTime = document.querySelector('.digital-time');
    if (digitalTime) {
        digitalTime.textContent = now.toLocaleTimeString('ar-SA', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
    
    // تحديث التاريخ
    const currentDate = document.querySelector('.current-date');
    if (currentDate) {
        currentDate.textContent = now.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
}

// تحديث التاريخ والوقت في الشريط العلوي
function updateHeaderDateTime() {
    const now = new Date();
    const headerTime = document.getElementById('headerTime');
    const headerDate = document.getElementById('headerDate');
    
    if (headerTime) {
        headerTime.textContent = now.toLocaleTimeString('ar-SA', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    if (headerDate) {
        headerDate.textContent = now.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

// معالجة تسجيل الدخول
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // التحقق من بيانات تسجيل الدخول
    if (username === systemData.currentUser && password === systemData.defaultPassword) {
        // إخفاء شاشة تسجيل الدخول
        document.getElementById('loginScreen').classList.add('d-none');
        // إظهار التطبيق الرئيسي
        document.getElementById('mainApp').classList.remove('d-none');
        
        // تحديث اسم المستخدم
        document.getElementById('currentUser').textContent = username;
        
        // رسالة ترحيب
        showNotification('مرحباً بك في نظام مستشفى الوحدة درنة', 'success');
        
        // تحديث البيانات
        updateDashboardStats();
        loadPatients();
        loadQueue();
        loadDepartments();
        loadUsers();
        loadNetworkDevices();
    } else {
        showNotification('اسم المستخدم أو كلمة المرور غير صحيحة', 'error');
        
        // تأثير اهتزاز للنموذج
        const loginCard = document.querySelector('.login-card');
        loginCard.style.animation = 'shake 0.5s';
        setTimeout(() => {
            loginCard.style.animation = '';
        }, 500);
    }
}

// تسجيل الخروج
function logout() {
    document.getElementById('mainApp').classList.add('d-none');
    document.getElementById('loginScreen').classList.remove('d-none');
    
    // مسح النموذج
    document.getElementById('loginForm').reset();
    
    showNotification('تم تسجيل الخروج بنجاح', 'info');
}

// عرض الأقسام
function showSection(sectionId) {
    // إخفاء جميع الأقسام
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.add('d-none');
    });
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId).classList.remove('d-none');
    
    // تحديث الروابط النشطة
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // تفعيل الرابط الحالي
    event.target.classList.add('active');
    
    // تحديث البيانات حسب القسم
    switch(sectionId) {
        case 'patients':
            loadPatients();
            break;
        case 'queue':
            loadQueue();
            break;
        case 'departments':
            loadDepartments();
            break;
        case 'reports':
            generateReport();
            break;
        case 'network':
            loadNetworkDevices();
            break;
        case 'users':
            loadUsers();
            break;
        case 'laboratory':
            loadLabTests();
            break;
        case 'pharmacy':
            loadMedicines();
            break;
        case 'statistics':
            loadStatistics();
            break;
    }
}

// تحديث إحصائيات لوحة التحكم
function updateDashboardStats() {
    // تحديث عدد المرضى اليوم
    document.getElementById('todayPatients').textContent = Math.floor(Math.random() * 50) + 20;
    
    // تحديث عدد المرضى في الطابور
    document.getElementById('queueCount').textContent = Math.floor(Math.random() * 15) + 5;
    
    // تحديث عدد الأقسام النشطة
    document.getElementById('activeDepartments').textContent = systemData.departments.length;
    
    // تحديث عدد المستخدمين المتصلين
    const onlineUsers = systemData.users.filter(user => user.status === 'متصل').length;
    document.getElementById('onlineUsers').textContent = onlineUsers;
}

// إنشاء الرسوم البيانية
function createCharts() {
    // الرسم البياني الشهري
    const monthlyCtx = document.getElementById('monthlyChart');
    if (monthlyCtx) {
        new Chart(monthlyCtx, {
            type: 'line',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                datasets: [{
                    label: 'عدد المرضى',
                    data: [450, 520, 480, 600, 580, 650],
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // رسم بياني دائري للأقسام
    const departmentCtx = document.getElementById('departmentChart');
    if (departmentCtx) {
        new Chart(departmentCtx, {
            type: 'doughnut',
            data: {
                labels: systemData.departments.map(dept => dept.name),
                datasets: [{
                    data: systemData.departments.map(dept => dept.patients),
                    backgroundColor: systemData.departments.map(dept => dept.color),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// تحميل البيانات الأولية
function loadInitialData() {
    // إنشاء بيانات وهمية للمرضى
    for (let i = 1; i <= 20; i++) {
        const patient = {
            id: i,
            name: `مريض رقم ${i}`,
            age: Math.floor(Math.random() * 60) + 20,
            gender: Math.random() > 0.5 ? 'ذكر' : 'أنثى',
            department: systemData.departments[Math.floor(Math.random() * systemData.departments.length)].name,
            status: ['في الانتظار', 'قيد الفحص', 'مكتمل'][Math.floor(Math.random() * 3)],
            registrationDate: new Date().toLocaleDateString('ar-SA'),
            phone: `091${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
            address: getRandomLocation()
        };
        systemData.patients.push(patient);
    }
    
    // إنشاء طابور وهمي
    for (let i = 1; i <= 8; i++) {
        systemData.queue.push({
            id: i,
            patientName: `مريض ${i}`,
            department: systemData.departments[Math.floor(Math.random() * systemData.departments.length)].name,
            waitTime: Math.floor(Math.random() * 30) + 5,
            priority: Math.random() > 0.8 ? 'عاجل' : 'عادي'
        });
    }
    
    // إنشاء بيانات وهمية للمختبر
    const testTypes = ['blood', 'urine', 'covid', 'xray'];
    const testNames = {
        'blood': 'تحليل دم',
        'urine': 'تحليل بول',
        'covid': 'فحص كوفيد',
        'xray': 'أشعة سينية'
    };
    const testStatuses = ['pending', 'processing', 'completed'];
    
    for (let i = 1; i <= 15; i++) {
        const testType = testTypes[Math.floor(Math.random() * testTypes.length)];
        const testStatus = testStatuses[Math.floor(Math.random() * testStatuses.length)];
        const patientIndex = Math.floor(Math.random() * systemData.patients.length);
        
        const test = {
            id: i,
            patientId: systemData.patients[patientIndex].id,
            patientName: systemData.patients[patientIndex].name,
            testType: testType,
            testName: testNames[testType],
            requestDate: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString('ar-SA'),
            status: testStatus,
            result: testStatus === 'completed' ? (Math.random() > 0.7 ? 'طبيعي' : 'غير طبيعي') : '',
            notes: ''
        };
        
        systemData.labTests.push(test);
    }
    
    // إنشاء بيانات وهمية للصيدلية
    const medicineTypes = ['tablet', 'syrup', 'injection', 'cream'];
    const medicineNames = [
        'باراسيتامول', 'أموكسيسيلين', 'أسبرين', 'أومبيرازول', 'ديكلوفيناك',
        'سيتريزين', 'ميتفورمين', 'أتينولول', 'فيتامين د', 'كالسيوم',
        'زينك', 'فيتامين سي', 'إيبوبروفين', 'رانيتيدين', 'دوكسيسيكلين'
    ];
    
    for (let i = 1; i <= 15; i++) {
        const medicineType = medicineTypes[Math.floor(Math.random() * medicineTypes.length)];
        const medicineName = medicineNames[Math.floor(Math.random() * medicineNames.length)];
        
        const medicine = {
            id: i,
            code: `MED${i.toString().padStart(3, '0')}`,
            name: medicineName,
            type: medicineType,
            quantity: Math.floor(Math.random() * 100) + 10,
            expiryDate: new Date(Date.now() + Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)).toLocaleDateString('ar-SA'),
            price: Math.floor(Math.random() * 50) + 5,
            notes: ''
        };
        
        systemData.medicines.push(medicine);
    }
    
    // إنشاء بيانات وهمية للوصفات الطبية
    for (let i = 1; i <= 8; i++) {
        const patientIndex = Math.floor(Math.random() * systemData.patients.length);
        const doctorIndex = systemData.users.findIndex(user => user.role === 'طبيب');
        
        const prescription = {
            id: i,
            patientId: systemData.patients[patientIndex].id,
            patientName: systemData.patients[patientIndex].name,
            doctorId: systemData.users[doctorIndex].username,
            doctorName: systemData.users[doctorIndex].fullName,
            date: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString('ar-SA'),
            medicines: [],
            notes: '',
            status: Math.random() > 0.3 ? 'dispensed' : 'pending'
        };
        
        // إضافة أدوية للوصفة
        const medicineCount = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < medicineCount; j++) {
            const medicineIndex = Math.floor(Math.random() * systemData.medicines.length);
            prescription.medicines.push({
                medicineId: systemData.medicines[medicineIndex].id,
                medicineName: systemData.medicines[medicineIndex].name,
                quantity: Math.floor(Math.random() * 3) + 1,
                instructions: 'مرة واحدة يومياً'
            });
        }
        
        systemData.prescriptions.push(prescription);
    }
}

// الحصول على موقع عشوائي
function getRandomLocation() {
    const locationIndex = Math.floor(Math.random() * systemData.locations.length);
    return systemData.locations[locationIndex].name;
}

// تحميل المرضى
function loadPatients() {
    const tbody = document.getElementById('patientsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    systemData.patients.forEach(patient => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.gender}</td>
            <td>${patient.department}</td>
            <td>
                <span class="badge bg-${getStatusColor(patient.status)}">
                    ${patient.status}
                </span>
            </td>
            <td>${patient.registrationDate}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewPatient(${patient.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning" onclick="editPatient(${patient.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-success" onclick="printPatientCard(${patient.id})">
                    <i class="fas fa-print"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePatient(${patient.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل الطابور
function loadQueue() {
    const queueList = document.getElementById('queueList');
    if (!queueList) return;
    
    queueList.innerHTML = '';
    
    systemData.queue.forEach((item, index) => {
        const queueItem = document.createElement('div');
        queueItem.className = `queue-item ${index === 0 ? 'current' : ''}`;
        queueItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <div class="patient-number">#${item.id}</div>
                    <div class="patient-name">${item.patientName}</div>
                    <div class="patient-department">
                        <small>${item.department}</small>
                    </div>
                </div>
                <div class="text-end">
                    <div class="wait-time">${item.waitTime} دقيقة</div>
                    <div class="priority">
                        <span class="badge bg-${item.priority === 'عاجل' ? 'danger' : 'secondary'}">
                            ${item.priority}
                        </span>
                    </div>
                </div>
            </div>
        `;
        queueList.appendChild(queueItem);
    });
    
    // تحديث معلومات المريض الحالي
    if (systemData.queue.length > 0) {
        const currentPatient = systemData.queue[0];
        document.getElementById('currentPatientInfo').innerHTML = `
            <strong>${currentPatient.patientName}</strong><br>
            القسم: ${currentPatient.department}<br>
            وقت الانتظار: ${currentPatient.waitTime} دقيقة
        `;
    }
    
    // تحديث إحصائيات الطابور
    document.getElementById('waitingCount').textContent = systemData.queue.length;
    const avgWaitTime = systemData.queue.reduce((sum, item) => sum + item.waitTime, 0) / systemData.queue.length;
    document.getElementById('avgWaitTime').textContent = `${Math.round(avgWaitTime)} دقيقة`;
}

// تحميل الأقسام
function loadDepartments() {
    const departmentsGrid = document.getElementById('departmentsGrid');
    if (!departmentsGrid) return;
    
    departmentsGrid.innerHTML = '';
    
    systemData.departments.forEach(department => {
        const col = document.createElement('div');
        col.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
        col.innerHTML = `
            <div class="department-card">
                <i class="fas ${department.icon}" style="color: ${department.color}"></i>
                <h5>${department.name}</h5>
                <div class="patient-count">${department.patients}</div>
                <small class="text-muted">مريض</small>
                <div class="mt-3">
                    <button class="btn btn-sm btn-outline-primary" onclick="manageDepartment('${department.id}')">
                        إدارة القسم
                    </button>
                </div>
            </div>
        `;
        departmentsGrid.appendChild(col);
    });
}

// تحميل المستخدمين
function loadUsers() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    systemData.users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.username}</td>
            <td>${user.fullName}</td>
            <td>${user.role}</td>
            <td>${user.lastLogin}</td>
            <td>
                <span class="badge bg-${user.status === 'متصل' ? 'success' : 'secondary'}">
                    ${user.status}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editUser('${user.username}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser('${user.username}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل أجهزة الشبكة
function loadNetworkDevices() {
    const connectedDevices = document.getElementById('connectedDevices');
    if (!connectedDevices) return;
    
    connectedDevices.innerHTML = '';
    
    systemData.connectedDevices.forEach(device => {
        const deviceItem = document.createElement('div');
        deviceItem.className = 'device-item';
        deviceItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <div class="device-name">
                        <i class="fas fa-${getDeviceIcon(device.type)}"></i>
                        ${device.name}
                    </div>
                    <div class="device-ip">${device.ip}</div>
                </div>
                <div>
                    <span class="device-status ${device.status === 'متصل' ? 'online' : device.status === 'تحذير' ? 'warning' : 'offline'}">
                        ${device.status}
                    </span>
                </div>
            </div>
        `;
        connectedDevices.appendChild(deviceItem);
    });
}

// إضافة مريض جديد
function showAddPatientModal() {
    const modal = new bootstrap.Modal(document.getElementById('addPatientModal'));
    modal.show();
}

function addPatient() {
    const form = document.getElementById('addPatientForm');
    const formData = new FormData(form);
    
    const newPatient = {
        id: systemData.patients.length + 1,
        name: formData.get('fullName'),
        age: formData.get('age'),
        gender: formData.get('gender') === 'male' ? 'ذكر' : 'أنثى',
        department: getDepartmentName(formData.get('department')),
        status: 'في الانتظار',
        registrationDate: new Date().toLocaleDateString('ar-SA'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        notes: formData.get('notes')
    };
    
    systemData.patients.push(newPatient);
    
    // إضافة إلى الطابور
    systemData.queue.push({
        id: systemData.queue.length + 1,
        patientName: newPatient.name,
        department: newPatient.department,
        waitTime: 0,
        priority: 'عادي'
    });
    
    // إغلاق النموذج
    const modal = bootstrap.Modal.getInstance(document.getElementById('addPatientModal'));
    modal.hide();
    
    // مسح النموذج
    form.reset();
    
    // تحديث البيانات
    loadPatients();
    loadQueue();
    updateDashboardStats();
    
    // طباعة بطاقة المريض
    printPatientCard(newPatient.id);
    
    showNotification('تم إضافة المريض بنجاح وطباعة البطاقة', 'success');
}

// طباعة بطاقة المريض
function printPatientCard(patientId) {
    const patient = systemData.patients.find(p => p.id === patientId);
    if (!patient) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>بطاقة مريض - ${patient.name}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .card { border: 2px solid #333; padding: 20px; max-width: 400px; margin: 0 auto; }
                .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 15px; }
                .info { margin: 10px 0; }
                .label { font-weight: bold; }
                .qr-code { text-align: center; margin: 15px 0; }
            </style>
        </head>
        <body>
            <div class="card">
                <div class="header">
                    <h2>مستشفى الوحدة درنة</h2>
                    <p>بطاقة مريض</p>
                </div>
                <div class="info">
                    <div><span class="label">رقم المريض:</span> ${patient.id}</div>
                    <div><span class="label">الاسم:</span> ${patient.name}</div>
                    <div><span class="label">العمر:</span> ${patient.age}</div>
                    <div><span class="label">الجنس:</span> ${patient.gender}</div>
                    <div><span class="label">القسم:</span> ${patient.department}</div>
                    <div><span class="label">تاريخ التسجيل:</span> ${patient.registrationDate}</div>
                    <div><span class="label">الهاتف:</span> ${patient.phone || 'غير محدد'}</div>
                </div>
                <div class="qr-code">
                    <div style="border: 1px solid #333; width: 80px; height: 80px; margin: 0 auto; display: flex; align-items: center; justify-content: center;">
                        QR Code
                    </div>
                </div>
                <div style="text-align: center; font-size: 12px; margin-top: 15px;">
                    <p>تم التسجيل بواسطة: ${systemData.currentUser}</p>
                    <p>تطوير: محمود - 0920719250</p>
                </div>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// استدعاء المريض التالي
function callNextPatient() {
    if (systemData.queue.length === 0) {
        showNotification('لا يوجد مرضى في الطابور', 'warning');
        return;
    }
    
    // إزالة المريض الأول من الطابور
    const calledPatient = systemData.queue.shift();
    
    // تحديث حالة المريض
    const patient = systemData.patients.find(p => p.name === calledPatient.patientName);
    if (patient) {
        patient.status = 'قيد الفحص';
    }
    
    // تحديث الواجهة
    loadQueue();
    loadPatients();
    updateDashboardStats();
    
    showNotification(`تم استدعاء ${calledPatient.patientName}`, 'success');
    
    // تشغيل صوت تنبيه (محاكاة)
    playNotificationSound();
}

// إنشاء التقارير
function generateReport() {
    const reportType = document.getElementById('reportType')?.value || 'daily';
    const fromDate = document.getElementById('fromDate')?.value;
    const toDate = document.getElementById('toDate')?.value;
    
    // محاكاة إنشاء التقرير
    const reportData = generateReportData(reportType);
    
    // تحديث الرسم البياني التفصيلي
    const detailedCtx = document.getElementById('detailedChart');
    if (detailedCtx) {
        new Chart(detailedCtx, {
            type: 'bar',
            data: {
                labels: reportData.labels,
                datasets: [{
                    label: 'عدد المرضى',
                    data: reportData.data,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgb(102, 126, 234)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // تحديث ملخص التقرير
    const reportSummary = document.getElementById('reportSummary');
    if (reportSummary) {
        reportSummary.innerHTML = `
            <div class="summary-item">
                <h6>إجمالي المرضى</h6>
                <h4 class="text-primary">${reportData.total}</h4>
            </div>
            <div class="summary-item">
                <h6>متوسط يومي</h6>
                <h4 class="text-success">${Math.round(reportData.average)}</h4>
            </div>
            <div class="summary-item">
                <h6>أعلى يوم</h6>
                <h4 class="text-warning">${Math.max(...reportData.data)}</h4>
            </div>
            <div class="summary-item">
                <h6>أقل يوم</h6>
                <h4 class="text-info">${Math.min(...reportData.data)}</h4>
            </div>
        `;
    }
}

// وظائف مساعدة
function getStatusColor(status) {
    switch(status) {
        case 'في الانتظار': return 'warning';
        case 'قيد الفحص': return 'primary';
        case 'مكتمل': return 'success';
        default: return 'secondary';
    }
}

function getDepartmentName(departmentId) {
    const department = systemData.departments.find(d => d.id === departmentId);
    return department ? department.name : departmentId;
}

function getDeviceIcon(type) {
    switch(type) {
        case 'computer': return 'desktop';
        case 'printer': return 'print';
        case 'server': return 'server';
        default: return 'question';
    }
}

function generateReportData(type) {
    let labels, data;
    
    switch(type) {
        case 'daily':
            labels = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
            data = [45, 52, 48, 61, 55, 67, 43];
            break;
        case 'weekly':
            labels = ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'];
            data = [320, 280, 350, 290];
            break;
        case 'monthly':
            labels = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];
            data = [1200, 1100, 1350, 1180, 1420, 1380];
            break;
        case 'yearly':
            labels = ['2021', '2022', '2023', '2024'];
            data = [12000, 13500, 15200, 8500];
            break;
        default:
            labels = ['البيانات'];
            data = [100];
    }
    
    return {
        labels,
        data,
        total: data.reduce((sum, val) => sum + val, 0),
        average: data.reduce((sum, val) => sum + val, 0) / data.length
    };
}

function showNotification(message, type = 'info') {
    // إنشاء عنصر التنبيه
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // إزالة التنبيه تلقائياً بعد 5 ثوان
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function playNotificationSound() {
    // محاكاة تشغيل صوت التنبيه
    console.log('🔊 تم استدعاء المريض التالي');
}

// تأثير الاهتزاز
const shakeKeyframes = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;

// إضافة تأثير الاهتزاز إلى CSS
const style = document.createElement('style');
style.textContent = shakeKeyframes;
document.head.appendChild(style);

// وظائف إضافية للإدارة
function viewPatient(patientId) {
    const patient = systemData.patients.find(p => p.id === patientId);
    if (patient) {
        showNotification(`عرض تفاصيل المريض: ${patient.name}`, 'info');
    }
}

function editPatient(patientId) {
    const patient = systemData.patients.find(p => p.id === patientId);
    if (patient) {
        showNotification(`تعديل بيانات المريض: ${patient.name}`, 'info');
    }
}

function deletePatient(patientId) {
    if (confirm('هل أنت متأكد من حذف هذا المريض؟')) {
        const index = systemData.patients.findIndex(p => p.id === patientId);
        if (index > -1) {
            const patientName = systemData.patients[index].name;
            
            // حذف المريض من المصفوفة
            systemData.patients.splice(index, 1);
            
            // حذف المريض من الطابور إذا كان موجوداً
            const queueIndex = systemData.queue.findIndex(q => q.patientName === patientName);
            if (queueIndex > -1) {
                systemData.queue.splice(queueIndex, 1);
            }
            
            // تحديث الواجهة
            loadPatients();
            loadQueue();
            updateDashboardStats();
            
            showNotification('تم حذف المريض بنجاح', 'success');
        }
    }
}

function manageDepartment(departmentId) {
    const department = systemData.departments.find(d => d.id === departmentId);
    if (department) {
        showNotification(`إدارة قسم: ${department.name}`, 'info');
    }
}

function editUser(username) {
    const user = systemData.users.find(u => u.username === username);
    if (user) {
        showNotification(`تعديل المستخدم: ${user.fullName}`, 'info');
    }
}

function deleteUser(username) {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
        const index = systemData.users.findIndex(u => u.username === username);
        if (index > -1) {
            systemData.users.splice(index, 1);
            loadUsers();
            showNotification('تم حذف المستخدم بنجاح', 'success');
        }
    }
}

function showAddUserModal() {
    const modal = new bootstrap.Modal(document.getElementById('addUserModal'));
    modal.show();
}

function addUser() {
    const form = document.getElementById('addUserForm');
    const formData = new FormData(form);
    
    const newUser = {
        username: formData.get('username'),
        fullName: formData.get('fullName'),
        role: formData.get('role'),
        lastLogin: new Date().toLocaleString('ar-SA', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }),
        status: 'متصل'
    };
    
    // التحقق من عدم تكرار اسم المستخدم
    if (systemData.users.some(user => user.username === newUser.username)) {
        showNotification('اسم المستخدم موجود بالفعل، الرجاء اختيار اسم آخر', 'error');
        return;
    }
    
    // إضافة المستخدم الجديد
    systemData.users.push(newUser);
    
    // إغلاق النموذج
    const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
    modal.hide();
    
    // مسح النموذج
    form.reset();
    
    // تحديث قائمة المستخدمين
    loadUsers();
    
    showNotification('تم إضافة المستخدم بنجاح', 'success');
}

function showAddDepartmentModal() {
    showNotification('فتح نموذج إضافة قسم جديد', 'info');
}

// تحميل بيانات المختبر
function loadLabTests() {
    const tbody = document.getElementById('testsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    systemData.labTests.forEach(test => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${test.id}</td>
            <td>${test.patientName}</td>
            <td>${test.testName}</td>
            <td>${test.requestDate}</td>
            <td>
                <span class="badge bg-${getTestStatusColor(test.status)}">
                    ${getTestStatusText(test.status)}
                </span>
            </td>
            <td>${test.result || '-'}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewTest(${test.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning" onclick="updateTestStatus(${test.id})">
                    <i class="fas fa-sync-alt"></i>
                </button>
                <button class="btn btn-sm btn-success" onclick="printTestResult(${test.id})">
                    <i class="fas fa-print"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteTest(${test.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل بيانات الصيدلية
function loadMedicines() {
    const tbody = document.getElementById('medicinesTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    systemData.medicines.forEach(medicine => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${medicine.code}</td>
            <td>${medicine.name}</td>
            <td>${getMedicineTypeText(medicine.type)}</td>
            <td>${medicine.quantity} <span class="badge bg-${getStockStatusColor(medicine.quantity)}">
                ${getStockStatusText(medicine.quantity)}
            </span></td>
            <td>${medicine.expiryDate}</td>
            <td>${medicine.price} د.ل</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editMedicine(${medicine.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-info" onclick="updateMedicineStock(${medicine.id})">
                    <i class="fas fa-boxes"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteMedicine(${medicine.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل إحصائيات العمر والسكن
function loadStatistics() {
    // إنشاء رسم بياني للعمر
    createAgeChart();
    
    // إنشاء رسم بياني للسكن
    createLocationChart();
    
    // تحديث جدول الإحصائيات
    updateStatisticsTable();
}

// إنشاء رسم بياني للعمر
function createAgeChart() {
    const ageCtx = document.getElementById('ageChart');
    if (!ageCtx) return;
    
    // تحليل بيانات العمر
    const ageGroups = {
        'أقل من 18': 0,
        '18-30': 0,
        '31-45': 0,
        '46-60': 0,
        'أكثر من 60': 0
    };
    
    systemData.patients.forEach(patient => {
        if (patient.age < 18) {
            ageGroups['أقل من 18']++;
        } else if (patient.age <= 30) {
            ageGroups['18-30']++;
        } else if (patient.age <= 45) {
            ageGroups['31-45']++;
        } else if (patient.age <= 60) {
            ageGroups['46-60']++;
        } else {
            ageGroups['أكثر من 60']++;
        }
    });
    
    new Chart(ageCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(ageGroups),
            datasets: [{
                label: 'عدد المرضى',
                data: Object.values(ageGroups),
                backgroundColor: [
                    '#4e73df',
                    '#1cc88a',
                    '#36b9cc',
                    '#f6c23e',
                    '#e74a3b'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// إنشاء رسم بياني للسكن
function createLocationChart() {
    const locationCtx = document.getElementById('locationChart');
    if (!locationCtx) return;
    
    new Chart(locationCtx, {
        type: 'pie',
        data: {
            labels: systemData.locations.map(loc => loc.name),
            datasets: [{
                data: systemData.locations.map(loc => loc.count),
                backgroundColor: [
                    '#4e73df',
                    '#1cc88a',
                    '#36b9cc',
                    '#f6c23e',
                    '#e74a3b',
                    '#858796'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// تحديث جدول الإحصائيات
function updateStatisticsTable() {
    const tbody = document.getElementById('statisticsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // إحصائيات العمر
    const ageGroups = {
        'أقل من 18': 0,
        '18-30': 0,
        '31-45': 0,
        '46-60': 0,
        'أكثر من 60': 0
    };
    
    systemData.patients.forEach(patient => {
        if (patient.age < 18) {
            ageGroups['أقل من 18']++;
        } else if (patient.age <= 30) {
            ageGroups['18-30']++;
        } else if (patient.age <= 45) {
            ageGroups['31-45']++;
        } else if (patient.age <= 60) {
            ageGroups['46-60']++;
        } else {
            ageGroups['أكثر من 60']++;
        }
    });
    
    const totalPatients = systemData.patients.length;
    
    // إضافة إحصائيات العمر إلى الجدول
    Object.entries(ageGroups).forEach(([group, count]) => {
        const percentage = totalPatients > 0 ? ((count / totalPatients) * 100).toFixed(1) : 0;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>الفئة العمرية: ${group}</td>
            <td>${count}</td>
            <td>${percentage}%</td>
            <td>${getAgeGroupNote(group, percentage)}</td>
        `;
        tbody.appendChild(row);
    });
    
    // إضافة فاصل
    const separatorRow = document.createElement('tr');
    separatorRow.innerHTML = `<td colspan="4" class="table-secondary text-center">توزيع المرضى حسب منطقة السكن</td>`;
    tbody.appendChild(separatorRow);
    
    // إضافة إحصائيات السكن إلى الجدول
    systemData.locations.forEach(location => {
        const percentage = totalPatients > 0 ? ((location.count / totalPatients) * 100).toFixed(1) : 0;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>منطقة: ${location.name}</td>
            <td>${location.count}</td>
            <td>${percentage}%</td>
            <td>${getLocationNote(location.name, percentage)}</td>
        `;
        tbody.appendChild(row);
    });
}

// الحصول على ملاحظة للفئة العمرية
function getAgeGroupNote(group, percentage) {
    if (percentage > 30) {
        return 'نسبة مرتفعة';
    } else if (percentage > 20) {
        return 'نسبة متوسطة';
    } else {
        return 'نسبة منخفضة';
    }
}

// الحصول على ملاحظة لمنطقة السكن
function getLocationNote(location, percentage) {
    if (percentage > 25) {
        return 'تركيز مرتفع';
    } else if (percentage > 15) {
        return 'تركيز متوسط';
    } else {
        return 'تركيز منخفض';
    }
}

// تحديث إحصائيات العمر والسكن
function refreshStatistics() {
    loadStatistics();
    showNotification('تم تحديث الإحصائيات بنجاح', 'success');
}

// الحصول على لون حالة الفحص
function getTestStatusColor(status) {
    switch(status) {
        case 'pending': return 'warning';
        case 'processing': return 'primary';
        case 'completed': return 'success';
        default: return 'secondary';
    }
}

// الحصول على نص حالة الفحص
function getTestStatusText(status) {
    switch(status) {
        case 'pending': return 'قيد الانتظار';
        case 'processing': return 'قيد التنفيذ';
        case 'completed': return 'مكتمل';
        default: return status;
    }
}

// الحصول على نص نوع الدواء
function getMedicineTypeText(type) {
    switch(type) {
        case 'tablet': return 'أقراص';
        case 'syrup': return 'شراب';
        case 'injection': return 'حقن';
        case 'cream': return 'كريم';
        default: return type;
    }
}

// الحصول على لون حالة المخزون
function getStockStatusColor(quantity) {
    if (quantity <= 0) {
        return 'danger';
    } else if (quantity < 10) {
        return 'warning';
    } else {
        return 'success';
    }
}

// الحصول على نص حالة المخزون
function getStockStatusText(quantity) {
    if (quantity <= 0) {
        return 'نفذ';
    } else if (quantity < 10) {
        return 'منخفض';
    } else {
        return 'متوفر';
    }
}

// وظائف المختبر
function showAddTestModal() {
    // ملء قائمة المرضى
    const patientSelect = document.querySelector('#addTestForm select[name="patientId"]');
    if (patientSelect) {
        patientSelect.innerHTML = '<option value="">اختر المريض...</option>';
        systemData.patients.forEach(patient => {
            patientSelect.innerHTML += `<option value="${patient.id}">${patient.name}</option>`;
        });
    }
    
    const modal = new bootstrap.Modal(document.getElementById('addTestModal'));
    modal.show();
}

function addTest() {
    const form = document.getElementById('addTestForm');
    const formData = new FormData(form);
    
    const patientId = parseInt(formData.get('patientId'));
    const patient = systemData.patients.find(p => p.id === patientId);
    
    if (!patient) {
        showNotification('الرجاء اختيار مريض صحيح', 'error');
        return;
    }
    
    const testType = formData.get('testType');
    const testNames = {
        'blood': 'تحليل دم',
        'urine': 'تحليل بول',
        'covid': 'فحص كوفيد',
        'xray': 'أشعة سينية',
        'other': 'فحص آخر'
    };
    
    const newTest = {
        id: systemData.labTests.length + 1,
        patientId: patientId,
        patientName: patient.name,
        testType: testType,
        testName: testNames[testType] || testType,
        requestDate: new Date().toLocaleDateString('ar-SA'),
        status: 'pending',
        result: '',
        notes: formData.get('notes'),
        priority: formData.get('priority')
    };
    
    systemData.labTests.push(newTest);
    
    // إغلاق النموذج
    const modal = bootstrap.Modal.getInstance(document.getElementById('addTestModal'));
    modal.hide();
    
    // مسح النموذج
    form.reset();
    
    // تحديث البيانات
    loadLabTests();
    
    showNotification('تم إضافة الفحص بنجاح', 'success');
}

function viewTest(testId) {
    const test = systemData.labTests.find(t => t.id === testId);
    if (test) {
        showNotification(`عرض تفاصيل الفحص: ${test.testName} للمريض ${test.patientName}`, 'info');
    }
}

function updateTestStatus(testId) {
    const test = systemData.labTests.find(t => t.id === testId);
    if (test) {
        // تحديث حالة الفحص
        if (test.status === 'pending') {
            test.status = 'processing';
        } else if (test.status === 'processing') {
            test.status = 'completed';
            test.result = Math.random() > 0.7 ? 'طبيعي' : 'غير طبيعي';
        } else {
            test.status = 'pending';
            test.result = '';
        }
        
        // تحديث البيانات
        loadLabTests();
        
        showNotification(`تم تحديث حالة الفحص إلى: ${getTestStatusText(test.status)}`, 'success');
    }
}

function printTestResult(testId) {
    const test = systemData.labTests.find(t => t.id === testId);
    if (!test) return;
    
    const patient = systemData.patients.find(p => p.id === test.patientId);
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>نتيجة فحص - ${test.testName}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .report { border: 2px solid #333; padding: 20px; max-width: 800px; margin: 0 auto; }
                .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 15px; }
                .info { margin: 10px 0; }
                .label { font-weight: bold; }
                .result { margin-top: 20px; padding: 15px; border: 1px solid #ddd; background-color: #f9f9f9; }
                .footer { text-align: center; font-size: 12px; margin-top: 30px; }
                .normal { color: green; font-weight: bold; }
                .abnormal { color: red; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="report">
                <div class="header">
                    <h2>مستشفى الوحدة درنة</h2>
                    <p>تقرير نتيجة فحص</p>
                </div>
                <div class="info">
                    <div><span class="label">رقم الفحص:</span> ${test.id}</div>
                    <div><span class="label">اسم المريض:</span> ${test.patientName}</div>
                    <div><span class="label">العمر:</span> ${patient ? patient.age : 'غير محدد'}</div>
                    <div><span class="label">الجنس:</span> ${patient ? patient.gender : 'غير محدد'}</div>
                    <div><span class="label">نوع الفحص:</span> ${test.testName}</div>
                    <div><span class="label">تاريخ الطلب:</span> ${test.requestDate}</div>
                    <div><span class="label">تاريخ النتيجة:</span> ${new Date().toLocaleDateString('ar-SA')}</div>
                </div>
                <div class="result">
                    <h3>النتيجة:</h3>
                    <p class="${test.result === 'طبيعي' ? 'normal' : 'abnormal'}">${test.result || 'لم يتم إكمال الفحص بعد'}</p>
                    ${test.notes ? `<p><span class="label">ملاحظات:</span> ${test.notes}</p>` : ''}
                </div>
                <div class="footer">
                    <p>تم إصدار هذا التقرير بواسطة: ${systemData.currentUser}</p>
                    <p>تطوير: محمود - 0920719250</p>
                </div>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

function deleteTest(testId) {
    if (confirm('هل أنت متأكد من حذف هذا الفحص؟')) {
        const index = systemData.labTests.findIndex(t => t.id === testId);
        if (index > -1) {
            systemData.labTests.splice(index, 1);
            loadLabTests();
            showNotification('تم حذف الفحص بنجاح', 'success');
        }
    }
}

// وظائف الصيدلية
function showAddMedicineModal() {
    const modal = new bootstrap.Modal(document.getElementById('addMedicineModal'));
    modal.show();
}

function addMedicine() {
    const form = document.getElementById('addMedicineForm');
    const formData = new FormData(form);
    
    const newMedicine = {
        id: systemData.medicines.length + 1,
        code: `MED${(systemData.medicines.length + 1).toString().padStart(3, '0')}`,
        name: formData.get('medicineName'),
        type: formData.get('medicineType'),
        quantity: parseInt(formData.get('quantity')),
        expiryDate: new Date(formData.get('expiryDate')).toLocaleDateString('ar-SA'),
        price: parseFloat(formData.get('price')),
        notes: formData.get('notes')
    };
    
    systemData.medicines.push(newMedicine);
    
    // إغلاق النموذج
    const modal = bootstrap.Modal.getInstance(document.getElementById('addMedicineModal'));
    modal.hide();
    
    // مسح النموذج
    form.reset();
    
    // تحديث البيانات
    loadMedicines();
    
    showNotification('تم إضافة الدواء بنجاح', 'success');
}

function editMedicine(medicineId) {
    const medicine = systemData.medicines.find(m => m.id === medicineId);
    if (medicine) {
        showNotification(`تعديل بيانات الدواء: ${medicine.name}`, 'info');
    }
}

function updateMedicineStock(medicineId) {
    const medicine = systemData.medicines.find(m => m.id === medicineId);
    if (medicine) {
        const newQuantity = prompt(`أدخل الكمية الجديدة للدواء ${medicine.name}:`, medicine.quantity);
        if (newQuantity !== null) {
            medicine.quantity = parseInt(newQuantity);
            loadMedicines();
            showNotification(`تم تحديث مخزون الدواء ${medicine.name} إلى ${medicine.quantity}`, 'success');
        }
    }
}

function deleteMedicine(medicineId) {
    if (confirm('هل أنت متأكد من حذف هذا الدواء؟')) {
        const index = systemData.medicines.findIndex(m => m.id === medicineId);
        if (index > -1) {
            systemData.medicines.splice(index, 1);
            loadMedicines();
            showNotification('تم حذف الدواء بنجاح', 'success');
        }
    }
}

function showDispenseMedicineModal() {
    // ملء قائمة المرضى
    const patientSelect = document.querySelector('#dispenseMedicineForm select[name="patientId"]');
    if (patientSelect) {
        patientSelect.innerHTML = '<option value="">اختر المريض...</option>';
        systemData.patients.forEach(patient => {
            patientSelect.innerHTML += `<option value="${patient.id}">${patient.name}</option>`;
        });
    }
    
    // ملء قائمة الأطباء
    const doctorSelect = document.querySelector('#dispenseMedicineForm select[name="doctorId"]');
    if (doctorSelect) {
        doctorSelect.innerHTML = '<option value="">اختر الطبيب...</option>';
        systemData.users.filter(user => user.role === 'طبيب').forEach(doctor => {
            doctorSelect.innerHTML += `<option value="${doctor.username}">${doctor.fullName}</option>`;
        });
    }
    
    // ملء قائمة الأدوية
    const medicineSelect = document.querySelector('#dispenseMedicineForm select[name="medicines[]"]');
    if (medicineSelect) {
        medicineSelect.innerHTML = '<option value="">اختر الدواء...</option>';
        systemData.medicines.filter(m => m.quantity > 0).forEach(medicine => {
            medicineSelect.innerHTML += `<option value="${medicine.id}">${medicine.name} (${medicine.quantity} متوفر)</option>`;
        });
    }
    
    const modal = new bootstrap.Modal(document.getElementById('dispenseMedicineModal'));
    modal.show();
}

function addMedicineItem() {
    const medicinesList = document.getElementById('medicinesList');
    const newItem = document.createElement('div');
    newItem.className = 'medicine-item row mb-2';
    newItem.innerHTML = `
        <div class="col-md-5">
            <select class="form-select" name="medicines[]" required>
                <option value="">اختر الدواء...</option>
                ${systemData.medicines.filter(m => m.quantity > 0).map(medicine => 
                    `<option value="${medicine.id}">${medicine.name} (${medicine.quantity} متوفر)</option>`
                ).join('')}
            </select>
        </div>
        <div class="col-md-3">
            <input type="number" class="form-control" name="quantities[]" placeholder="الكمية" required>
        </div>
        <div class="col-md-3">
            <input type="text" class="form-control" name="instructions[]" placeholder="التعليمات">
        </div>
        <div class="col-md-1">
            <button type="button" class="btn btn-danger" onclick="removeMedicineItem(this)">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    medicinesList.appendChild(newItem);
}

function removeMedicineItem(button) {
    const medicinesList = document.getElementById('medicinesList');
    if (medicinesList.children.length > 1) {
        button.closest('.medicine-item').remove();
    } else {
        showNotification('يجب أن تحتوي الوصفة على دواء واحد على الأقل', 'warning');
    }
}

function dispenseMedicine() {
    const form = document.getElementById('dispenseMedicineForm');
    const formData = new FormData(form);
    
    const patientId = parseInt(formData.get('patientId'));
    const patient = systemData.patients.find(p => p.id === patientId);
    
    if (!patient) {
        showNotification('الرجاء اختيار مريض صحيح', 'error');
        return;
    }
    
    const doctorId = formData.get('doctorId');
    const doctor = systemData.users.find(u => u.username === doctorId);
    
    const medicineIds = formData.getAll('medicines[]');
    const quantities = formData.getAll('quantities[]');
    const instructions = formData.getAll('instructions[]');
    
    if (medicineIds.length === 0 || medicineIds[0] === '') {
        showNotification('الرجاء إضافة دواء واحد على الأقل', 'error');
        return;
    }
    
    const prescriptionMedicines = [];
    
    for (let i = 0; i < medicineIds.length; i++) {
        if (medicineIds[i] === '') continue;
        
        const medicineId = parseInt(medicineIds[i]);
        const medicine = systemData.medicines.find(m => m.id === medicineId);
        
        if (!medicine) continue;
        
        const quantity = parseInt(quantities[i]) || 1;
        
        if (quantity > medicine.quantity) {
            showNotification(`الكمية المطلوبة من ${medicine.name} غير متوفرة. المتوفر: ${medicine.quantity}`, 'error');
            return;
        }
        
        // تحديث المخزون
        medicine.quantity -= quantity;
        
        prescriptionMedicines.push({
            medicineId: medicineId,
            medicineName: medicine.name,
            quantity: quantity,
            instructions: instructions[i] || 'حسب توجيهات الطبيب'
        });
    }
    
    const newPrescription = {
        id: systemData.prescriptions.length + 1,
        patientId: patientId,
        patientName: patient.name,
        doctorId: doctorId,
        doctorName: doctor ? doctor.fullName : 'غير محدد',
        date: new Date().toLocaleDateString('ar-SA'),
        medicines: prescriptionMedicines,
        notes: formData.get('notes'),
        status: 'dispensed'
    };
    
    systemData.prescriptions.push(newPrescription);
    
    // إغلاق النموذج
    const modal = bootstrap.Modal.getInstance(document.getElementById('dispenseMedicineModal'));
    modal.hide();
    
    // مسح النموذج
    form.reset();
    
    // تحديث البيانات
    loadMedicines();
    
    // طباعة الوصفة
    printPrescription(newPrescription.id);
    
    showNotification('تم صرف الوصفة الطبية بنجاح', 'success');
}

function printPrescription(prescriptionId) {
    const prescription = systemData.prescriptions.find(p => p.id === prescriptionId);
    if (!prescription) return;
    
    const patient = systemData.patients.find(p => p.id === prescription.patientId);
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>وصفة طبية - ${prescription.patientName}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .prescription { border: 2px solid #333; padding: 20px; max-width: 800px; margin: 0 auto; }
                .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 15px; }
                .info { margin: 10px 0; }
                .label { font-weight: bold; }
                .medicines { margin-top: 20px; }
                .medicine-item { padding: 10px; border-bottom: 1px solid #ddd; }
                .footer { text-align: center; font-size: 12px; margin-top: 30px; }
            </style>
        </head>
        <body>
            <div class="prescription">
                <div class="header">
                    <h2>مستشفى الوحدة درنة</h2>
                    <p>وصفة طبية</p>
                </div>
                <div class="info">
                    <div><span class="label">رقم الوصفة:</span> ${prescription.id}</div>
                    <div><span class="label">اسم المريض:</span> ${prescription.patientName}</div>
                    <div><span class="label">العمر:</span> ${patient ? patient.age : 'غير محدد'}</div>
                    <div><span class="label">الطبيب:</span> ${prescription.doctorName}</div>
                    <div><span class="label">التاريخ:</span> ${prescription.date}</div>
                </div>
                <div class="medicines">
                    <h3>الأدوية:</h3>
                    ${prescription.medicines.map(med => `
                        <div class="medicine-item">
                            <div><span class="label">الدواء:</span> ${med.medicineName}</div>
                            <div><span class="label">الكمية:</span> ${med.quantity}</div>
                            <div><span class="label">التعليمات:</span> ${med.instructions}</div>
                        </div>
                    `).join('')}
                </div>
                ${prescription.notes ? `
                    <div style="margin-top: 20px;">
                        <span class="label">ملاحظات:</span>
                        <p>${prescription.notes}</p>
                    </div>
                ` : ''}
                <div class="footer">
                    <p>تم صرف الوصفة بواسطة: ${systemData.currentUser}</p>
                    <p>تطوير: محمود - 0920719250</p>
                </div>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// تحديث البيانات كل دقيقة
setInterval(() => {
    updateDashboardStats();
    
    // محاكاة تحديث أوقات الانتظار
    systemData.queue.forEach(item => {
        item.waitTime += 1;
    });
    
    if (document.getElementById('queue').classList.contains('d-none') === false) {
        loadQueue();
    }
    
    // تحديث عدادات الإعدادات
    updateSettingsCounters();
}, 60000);

// تحديث التاريخ الميلادي
function updateGregorianDate() {
    const dateElements = document.querySelectorAll('#currentDate, #currentDateSettings');
    const now = new Date();
    
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    const gregorianDate = now.toLocaleDateString('ar-SA', options);
    
    dateElements.forEach(element => {
        if (element) {
            element.textContent = gregorianDate;
        }
    });
}

// تحديث عدادات الإعدادات
function updateSettingsCounters() {
    const patientCountBadge = document.getElementById('patientCountBadge');
    const queueCountBadge = document.getElementById('queueCountBadge');
    
    if (patientCountBadge) {
        patientCountBadge.textContent = systemData.patients.length;
    }
    
    if (queueCountBadge) {
        queueCountBadge.textContent = systemData.queue.length;
    }
}

// تغيير نمط النظام
function changeTheme(theme) {
    const body = document.body;
    
    // إزالة جميع الأنماط السابقة
    body.classList.remove('theme-light', 'theme-dark', 'theme-blue', 'theme-green');
    
    // إضافة النمط الجديد
    body.classList.add(`theme-${theme}`);
    
    // حفظ الإعداد في التخزين المحلي
    localStorage.setItem('theme', theme);
    
    showNotification(`تم تغيير نمط النظام إلى ${getThemeName(theme)}`, 'success');
}

// الحصول على اسم النمط
function getThemeName(theme) {
    switch(theme) {
        case 'light': return 'الفاتح';
        case 'dark': return 'الداكن';
        case 'blue': return 'الأزرق';
        case 'green': return 'الأخضر';
        default: return theme;
    }
}

// تغيير حجم الخط
function changeFontSize(size) {
    const html = document.documentElement;
    
    // إزالة جميع أحجام الخط السابقة
    html.classList.remove('font-small', 'font-medium', 'font-large');
    
    // إضافة حجم الخط الجديد
    html.classList.add(`font-${size}`);
    
    // حفظ الإعداد في التخزين المحلي
    localStorage.setItem('fontSize', size);
    
    showNotification(`تم تغيير حجم الخط إلى ${getFontSizeName(size)}`, 'success');
}

// الحصول على اسم حجم الخط
function getFontSizeName(size) {
    switch(size) {
        case 'small': return 'صغير';
        case 'medium': return 'متوسط';
        case 'large': return 'كبير';
        default: return size;
    }
}

// تغيير تنسيق التاريخ
function changeDateFormat(format) {
    // حفظ الإعداد في التخزين المحلي
    localStorage.setItem('dateFormat', format);
    
    showNotification(`تم تغيير تنسيق التاريخ إلى ${getDateFormatName(format)}`, 'success');
    
    // تحديث التاريخ
    updateGregorianDate();
}

// الحصول على اسم تنسيق التاريخ
function getDateFormatName(format) {
    switch(format) {
        case 'hijri': return 'هجري';
        case 'gregorian': return 'ميلادي';
        case 'both': return 'هجري وميلادي';
        default: return format;
    }
}

// حفظ الإعدادات
function saveSettings() {
    const settings = {
        theme: document.getElementById('themeSelector').value,
        fontSize: document.getElementById('fontSizeSelector').value,
        dateFormat: document.getElementById('dateFormatSelector').value,
        animations: document.getElementById('animationsToggle').checked,
        itemsPerPage: document.getElementById('itemsPerPageSelector').value,
        refreshInterval: document.getElementById('refreshIntervalInput').value,
        autoRefresh: document.getElementById('autoRefreshToggle').checked,
        notifications: document.getElementById('notificationsToggle').checked
    };
    
    // حفظ الإعدادات في التخزين المحلي
    localStorage.setItem('settings', JSON.stringify(settings));
    
    showNotification('تم حفظ الإعدادات بنجاح', 'success');
}

// تأكيد حذف جميع المرضى
function confirmBulkDeletePatients() {
    const modal = new bootstrap.Modal(document.getElementById('confirmBulkDeleteModal'));
    modal.show();
}

// حذف جميع المرضى
function bulkDeletePatients() {
    // حذف جميع المرضى
    systemData.patients = [];
    
    // حذف جميع العناصر في الطابور
    systemData.queue = [];
    
    // تحديث واجهة المستخدم
    loadPatients();
    loadQueue();
    updateDashboardStats();
    updateSettingsCounters();
    
    // إغلاق النافذة المنبثقة
    const modal = bootstrap.Modal.getInstance(document.getElementById('confirmBulkDeleteModal'));
    modal.hide();
    
    // إعادة تعيين مربع الاختيار
    document.getElementById('confirmDeleteCheckbox').checked = false;
    document.getElementById('bulkDeleteButton').disabled = true;
    
    showNotification('تم حذف جميع المرضى بنجاح', 'success');
}

// تأكيد إعادة تعيين الطابور
function confirmResetQueue() {
    if (confirm('هل أنت متأكد من إعادة تعيين الطابور؟ سيتم حذف جميع العناصر في الطابور.')) {
        // حذف جميع العناصر في الطابور
        systemData.queue = [];
        
        // تحديث واجهة المستخدم
        loadQueue();
        updateDashboardStats();
        updateSettingsCounters();
        
        showNotification('تم إعادة تعيين الطابور بنجاح', 'success');
    }
}

// نسخ احتياطي لبيانات النظام
function backupSystemData() {
    const data = JSON.stringify(systemData);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `hospital_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    showNotification('تم تنزيل النسخة الاحتياطية بنجاح', 'success');
}

// عرض نافذة استعادة البيانات
function showRestoreDataModal() {
    const modal = new bootstrap.Modal(document.getElementById('restoreDataModal'));
    modal.show();
}

// استعادة بيانات النظام
function restoreSystemData() {
    const fileInput = document.getElementById('backupFileInput');
    
    if (!fileInput.files.length) {
        showNotification('الرجاء اختيار ملف النسخة الاحتياطية', 'error');
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // التحقق من صحة البيانات
            if (!data.patients || !data.queue || !data.departments || !data.users) {
                showNotification('ملف النسخة الاحتياطية غير صالح', 'error');
                return;
            }
            
            // استعادة البيانات
            systemData.patients = data.patients;
            systemData.queue = data.queue;
            systemData.departments = data.departments;
            systemData.users = data.users;
            
            if (data.labTests) systemData.labTests = data.labTests;
            if (data.medicines) systemData.medicines = data.medicines;
            if (data.prescriptions) systemData.prescriptions = data.prescriptions;
            if (data.locations) systemData.locations = data.locations;
            
            // تحديث واجهة المستخدم
            loadPatients();
            loadQueue();
            loadDepartments();
            loadUsers();
            updateDashboardStats();
            updateSettingsCounters();
            
            // إغلاق النافذة المنبثقة
            const modal = bootstrap.Modal.getInstance(document.getElementById('restoreDataModal'));
            modal.hide();
            
            showNotification('تم استعادة البيانات بنجاح', 'success');
        } catch (error) {
            showNotification('حدث خطأ أثناء استعادة البيانات: ' + error.message, 'error');
        }
    };
    
    reader.readAsText(file);
}

// تصدير البيانات للاستخدام العام
window.systemData = systemData;