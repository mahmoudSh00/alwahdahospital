/**
 * الوظائف المتقدمة لنظام إدارة مستشفى الوحدة درنة
 * تطوير: محمود - 0920719250
 */

// =============== نظام الإشعارات المتقدم ===============

class NotificationSystem {
    constructor() {
        this.notifications = [];
        this.container = this.createContainer();
    }
    
    createContainer() {
        const container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            max-width: 400px;
        `;
        document.body.appendChild(container);
        return container;
    }
    
    show(message, type = 'info', duration = 5000, actions = []) {
        const notification = this.createNotification(message, type, actions);
        this.container.appendChild(notification);
        
        // تأثير الظهور
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // الإزالة التلقائية
        if (duration > 0) {
            setTimeout(() => {
                this.remove(notification);
            }, duration);
        }
        
        return notification;
    }
    
    createNotification(message, type, actions) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            margin-bottom: 10px;
            padding: 15px;
            transform: translateX(400px);
            transition: all 0.3s ease;
            border-left: 4px solid ${this.getTypeColor(type)};
        `;
        
        const icon = this.getTypeIcon(type);
        const actionsHtml = actions.map(action => 
            `<button class="btn btn-sm btn-outline-primary me-2" onclick="${action.callback}">${action.text}</button>`
        ).join('');
        
        notification.innerHTML = `
            <div class="d-flex align-items-start">
                <div class="me-3">
                    <i class="fas ${icon}" style="color: ${this.getTypeColor(type)}; font-size: 1.2rem;"></i>
                </div>
                <div class="flex-grow-1">
                    <div class="notification-message">${message}</div>
                    ${actionsHtml ? `<div class="mt-2">${actionsHtml}</div>` : ''}
                </div>
                <button class="btn-close" onclick="notificationSystem.remove(this.parentElement.parentElement)"></button>
            </div>
        `;
        
        // إضافة الفئة للظهور
        notification.classList.add = function(className) {
            if (className === 'show') {
                this.style.transform = 'translateX(0)';
            }
        };
        
        return notification;
    }
    
    getTypeColor(type) {
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        return colors[type] || colors.info;
    }
    
    getTypeIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        return icons[type] || icons.info;
    }
    
    remove(notification) {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// إنشاء نظام الإشعارات العام
const notificationSystem = new NotificationSystem();

// =============== نظام الطباعة المتقدم ===============

class PrintSystem {
    static printPatientCard(patient) {
        const printContent = this.generatePatientCardHTML(patient);
        this.openPrintWindow(printContent, 'بطاقة مريض - ' + patient.name);
    }
    
    static generatePatientCardHTML(patient) {
        const currentDate = new Date().toLocaleDateString('ar-SA');
        const currentTime = new Date().toLocaleTimeString('ar-SA');
        
        return `
            <!DOCTYPE html>
            <html dir="rtl" lang="ar">
            <head>
                <meta charset="UTF-8">
                <title>بطاقة مريض - ${patient.name}</title>
                <link href="css/print.css" rel="stylesheet">
                <style>
                    body { font-family: 'Arial', sans-serif; margin: 0; padding: 20px; }
                    .patient-card { max-width: 400px; margin: 0 auto; }
                </style>
            </head>
            <body>
                <div class="patient-card-print">
                    <div class="header">
                        <h2>🏥 مستشفى الوحدة درنة</h2>
                        <p>بطاقة مريض</p>
                    </div>
                    
                    <div class="info">
                        <div class="info-row">
                            <span class="label">رقم المريض:</span>
                            <span class="value">${patient.id}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">الاسم الكامل:</span>
                            <span class="value">${patient.name}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">العمر:</span>
                            <span class="value">${patient.age} سنة</span>
                        </div>
                        <div class="info-row">
                            <span class="label">الجنس:</span>
                            <span class="value">${patient.gender}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">القسم:</span>
                            <span class="value">${patient.department}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">رقم الهاتف:</span>
                            <span class="value">${patient.phone || 'غير محدد'}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">تاريخ التسجيل:</span>
                            <span class="value">${patient.registrationDate}</span>
                        </div>
                    </div>
                    
                    <div class="qr-code">
                        <div class="qr-placeholder">
                            QR Code<br>
                            ${patient.id}
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p>تم الطباعة في: ${currentDate} - ${currentTime}</p>
                        <p>بواسطة: ${systemData.currentUser}</p>
                        <p>تطوير: محمود - 0920719250</p>
                    </div>
                </div>
            </body>
            </html>
        `;
    }
    
    static printReport(reportData, reportType) {
        const printContent = this.generateReportHTML(reportData, reportType);
        this.openPrintWindow(printContent, `تقرير ${reportType}`);
    }
    
    static generateReportHTML(reportData, reportType) {
        const currentDate = new Date().toLocaleDateString('ar-SA');
        
        return `
            <!DOCTYPE html>
            <html dir="rtl" lang="ar">
            <head>
                <meta charset="UTF-8">
                <title>تقرير ${reportType}</title>
                <link href="css/print.css" rel="stylesheet">
            </head>
            <body>
                <div class="report-print">
                    <div class="report-header">
                        <div class="report-title">مستشفى الوحدة درنة</div>
                        <div class="report-title">تقرير ${reportType}</div>
                        <div class="report-date">تاريخ التقرير: ${currentDate}</div>
                    </div>
                    
                    <div class="summary-box">
                        <div class="summary-title">ملخص الإحصائيات</div>
                        <div class="summary-item">
                            <span>إجمالي المرضى:</span>
                            <span>${reportData.total}</span>
                        </div>
                        <div class="summary-item">
                            <span>المتوسط اليومي:</span>
                            <span>${Math.round(reportData.average)}</span>
                        </div>
                        <div class="summary-item">
                            <span>أعلى قيمة:</span>
                            <span>${Math.max(...reportData.data)}</span>
                        </div>
                        <div class="summary-item">
                            <span>أقل قيمة:</span>
                            <span>${Math.min(...reportData.data)}</span>
                        </div>
                    </div>
                    
                    <table>
                        <thead>
                            <tr>
                                <th>الفترة</th>
                                <th>عدد المرضى</th>
                                <th>النسبة المئوية</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${reportData.labels.map((label, index) => `
                                <tr>
                                    <td>${label}</td>
                                    <td>${reportData.data[index]}</td>
                                    <td>${((reportData.data[index] / reportData.total) * 100).toFixed(1)}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    
                    <div class="footer">
                        <p>تم إنشاء التقرير بواسطة: ${systemData.currentUser}</p>
                        <p>تطوير: محمود - 0920719250</p>
                    </div>
                </div>
            </body>
            </html>
        `;
    }
    
    static openPrintWindow(content, title) {
        const printWindow = window.open('', '_blank', 'width=800,height=600');
        printWindow.document.write(content);
        printWindow.document.close();
        
        printWindow.onload = function() {
            printWindow.focus();
            printWindow.print();
        };
    }
}

// =============== نظام النسخ الاحتياطي ===============

class BackupSystem {
    static createBackup() {
        const backupData = {
            timestamp: new Date().toISOString(),
            version: '1.0',
            data: {
                patients: systemData.patients,
                queue: systemData.queue,
                departments: systemData.departments,
                users: systemData.users,
                settings: this.getSystemSettings()
            }
        };
        
        const dataStr = JSON.stringify(backupData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `hospital_backup_${new Date().toISOString().slice(0, 10)}.json`;
        link.click();
        
        notificationSystem.show('تم إنشاء النسخة الاحتياطية بنجاح', 'success');
    }
    
    static restoreBackup(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const backupData = JSON.parse(e.target.result);
                
                if (BackupSystem.validateBackup(backupData)) {
                    BackupSystem.applyBackup(backupData);
                    notificationSystem.show('تم استعادة النسخة الاحتياطية بنجاح', 'success');
                    location.reload();
                } else {
                    notificationSystem.show('ملف النسخة الاحتياطية غير صالح', 'error');
                }
            } catch (error) {
                notificationSystem.show('خطأ في قراءة ملف النسخة الاحتياطية', 'error');
            }
        };
        reader.readAsText(file);
    }
    
    static validateBackup(backupData) {
        return backupData && 
               backupData.data && 
               backupData.data.patients && 
               backupData.data.queue && 
               backupData.data.departments;
    }
    
    static applyBackup(backupData) {
        systemData.patients = backupData.data.patients || [];
        systemData.queue = backupData.data.queue || [];
        systemData.departments = backupData.data.departments || [];
        systemData.users = backupData.data.users || [];
        
        // حفظ البيانات في localStorage
        localStorage.setItem('hospitalData', JSON.stringify(systemData));
    }
    
    static getSystemSettings() {
        return {
            currentUser: systemData.currentUser,
            theme: 'default',
            language: 'ar'
        };
    }
}

// =============== نظام البحث المتقدم ===============

class SearchSystem {
    static searchPatients(query, filters = {}) {
        const results = systemData.patients.filter(patient => {
            // البحث النصي
            const textMatch = !query || 
                patient.name.toLowerCase().includes(query.toLowerCase()) ||
                patient.id.toString().includes(query) ||
                patient.phone.includes(query);
            
            // فلترة القسم
            const departmentMatch = !filters.department || 
                patient.department === filters.department;
            
            // فلترة الحالة
            const statusMatch = !filters.status || 
                patient.status === filters.status;
            
            // فلترة العمر
            const ageMatch = (!filters.minAge || patient.age >= filters.minAge) &&
                            (!filters.maxAge || patient.age <= filters.maxAge);
            
            return textMatch && departmentMatch && statusMatch && ageMatch;
        });
        
        return results;
    }
    
    static highlightSearchResults(results, query) {
        const container = document.getElementById('searchResults');
        if (!container) return;
        
        container.innerHTML = '';
        
        if (results.length === 0) {
            container.innerHTML = '<div class="alert alert-info">لم يتم العثور على نتائج</div>';
            return;
        }
        
        results.forEach(patient => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <div class="card mb-2">
                    <div class="card-body">
                        <h6 class="card-title">${this.highlightText(patient.name, query)}</h6>
                        <p class="card-text">
                            <small class="text-muted">
                                رقم المريض: ${patient.id} | 
                                القسم: ${patient.department} | 
                                الحالة: ${patient.status}
                            </small>
                        </p>
                        <button class="btn btn-sm btn-primary" onclick="viewPatient(${patient.id})">
                            عرض التفاصيل
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(resultItem);
        });
    }
    
    static highlightText(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }
}

// =============== نظام الاختصارات ===============

class ShortcutSystem {
    constructor() {
        this.shortcuts = {
            'ctrl+n': () => showAddPatientModal(),
            'ctrl+s': () => this.saveCurrentData(),
            'ctrl+p': () => this.printCurrentView(),
            'ctrl+f': () => this.focusSearch(),
            'f1': () => this.showHelp(),
            'escape': () => this.closeModals()
        };
        
        this.init();
    }
    
    init() {
        document.addEventListener('keydown', (e) => {
            const key = this.getKeyString(e);
            if (this.shortcuts[key]) {
                e.preventDefault();
                this.shortcuts[key]();
            }
        });
    }
    
    getKeyString(e) {
        let key = '';
        if (e.ctrlKey) key += 'ctrl+';
        if (e.altKey) key += 'alt+';
        if (e.shiftKey) key += 'shift+';
        key += e.key.toLowerCase();
        return key;
    }
    
    saveCurrentData() {
        localStorage.setItem('hospitalData', JSON.stringify(systemData));
        notificationSystem.show('تم حفظ البيانات', 'success', 2000);
    }
    
    printCurrentView() {
        window.print();
    }
    
    focusSearch() {
        const searchField = document.getElementById('patientSearch');
        if (searchField) {
            searchField.focus();
        }
    }
    
    showHelp() {
        const helpModal = new bootstrap.Modal(document.getElementById('helpModal') || this.createHelpModal());
        helpModal.show();
    }
    
    createHelpModal() {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.id = 'helpModal';
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">اختصارات لوحة المفاتيح</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <table class="table">
                            <tr><td>Ctrl + N</td><td>إضافة مريض جديد</td></tr>
                            <tr><td>Ctrl + S</td><td>حفظ البيانات</td></tr>
                            <tr><td>Ctrl + P</td><td>طباعة</td></tr>
                            <tr><td>Ctrl + F</td><td>البحث</td></tr>
                            <tr><td>F1</td><td>المساعدة</td></tr>
                            <tr><td>Escape</td><td>إغلاق النوافذ</td></tr>
                        </table>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }
    
    closeModals() {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) {
                modalInstance.hide();
            }
        });
    }
}

// =============== نظام التحديثات التلقائية ===============

class AutoUpdateSystem {
    constructor() {
        this.updateInterval = 30000; // 30 ثانية
        this.init();
    }
    
    init() {
        setInterval(() => {
            this.updateDashboard();
            this.updateQueue();
            this.checkNetworkStatus();
        }, this.updateInterval);
    }
    
    updateDashboard() {
        // تحديث الإحصائيات
        updateDashboardStats();
        
        // تحديث الوقت
        updateHeaderDateTime();
    }
    
    updateQueue() {
        // تحديث أوقات الانتظار
        systemData.queue.forEach(item => {
            item.waitTime += 0.5; // زيادة نصف دقيقة
        });
        
        // إعادة تحميل الطابور إذا كان مرئياً
        if (!document.getElementById('queue').classList.contains('d-none')) {
            loadQueue();
        }
    }
    
    checkNetworkStatus() {
        // محاكاة فحص حالة الشبكة
        systemData.connectedDevices.forEach(device => {
            // تغيير عشوائي لحالة الأجهزة
            if (Math.random() < 0.05) { // 5% احتمال تغيير الحالة
                const statuses = ['متصل', 'غير متصل', 'تحذير'];
                device.status = statuses[Math.floor(Math.random() * statuses.length)];
            }
        });
        
        // تحديث عرض الشبكة إذا كان مرئياً
        if (!document.getElementById('network').classList.contains('d-none')) {
            loadNetworkDevices();
        }
    }
}

// =============== نظام التصدير ===============

class ExportSystem {
    static exportToCSV(data, filename) {
        const csvContent = this.convertToCSV(data);
        this.downloadFile(csvContent, filename + '.csv', 'text/csv');
    }
    
    static exportToJSON(data, filename) {
        const jsonContent = JSON.stringify(data, null, 2);
        this.downloadFile(jsonContent, filename + '.json', 'application/json');
    }
    
    static convertToCSV(data) {
        if (!data || data.length === 0) return '';
        
        const headers = Object.keys(data[0]);
        const csvRows = [];
        
        // إضافة العناوين
        csvRows.push(headers.join(','));
        
        // إضافة البيانات
        data.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' ? `"${value}"` : value;
            });
            csvRows.push(values.join(','));
        });
        
        return csvRows.join('\n');
    }
    
    static downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        
        URL.revokeObjectURL(url);
    }
}

// =============== تهيئة الأنظمة المتقدمة ===============

document.addEventListener('DOMContentLoaded', function() {
    // تهيئة نظام الاختصارات
    new ShortcutSystem();
    
    // تهيئة نظام التحديثات التلقائية
    new AutoUpdateSystem();
    
    // تحميل البيانات المحفوظة
    const savedData = localStorage.getItem('hospitalData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            Object.assign(systemData, parsedData);
        } catch (error) {
            console.error('خطأ في تحميل البيانات المحفوظة:', error);
        }
    }
    
    // حفظ البيانات تلقائياً كل دقيقة
    setInterval(() => {
        localStorage.setItem('hospitalData', JSON.stringify(systemData));
    }, 60000);
});

// =============== وظائف إضافية للواجهة ===============

// تحسين تجربة المستخدم
function enhanceUserExperience() {
    // إضافة تأثيرات التحميل
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 1000);
            }
        });
    });
    
    // إضافة تأثيرات الهوفر للبطاقات
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// تحسين الأداء
function optimizePerformance() {
    // تأخير تحميل الصور
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// تصدير الوظائف للاستخدام العام
window.NotificationSystem = NotificationSystem;
window.PrintSystem = PrintSystem;
window.BackupSystem = BackupSystem;
window.SearchSystem = SearchSystem;
window.ExportSystem = ExportSystem;
window.notificationSystem = notificationSystem;