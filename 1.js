// وظيفة التنقل بين الصفحات
function goTo(pageId) {
    document.querySelectorAll('.sub-page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    window.scrollTo(0,0);
}

// إظهار وإخفاء قائمة الإتاحة
function toggleAccessMenu() {
    const menu = document.getElementById('accessMenu');
    menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}

// تغيير حجم الخط
function changeFontSize(amount) {
    const elements = document.querySelectorAll('p, li, span, .brand-name, .page-title, .custom-btn');
    elements.forEach(el => {
        const currentSize = window.getComputedStyle(el).fontSize;
        el.style.fontSize = (parseFloat(currentSize) + amount) + 'px';
    });
}

// عكس ألوان الصفحة
function toggleInvert() {
    const body = document.getElementById('mainBody');
    body.style.filter = body.style.filter === 'invert(1)' ? 'none' : 'invert(1)';
}

// إعادة الضبط للإعدادات الافتراضية
function resetAccess() {
    const elements = document.querySelectorAll('p, li, span, .brand-name, .page-title, .custom-btn');
    elements.forEach(el => el.style.fontSize = '');
    document.getElementById('mainBody').style.filter = 'none';
    document.getElementById('accessMenu').style.display = 'none';
}