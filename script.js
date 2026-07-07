// =============================================
// KHỞI ĐỘNG
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initializeScrollReveal();
    initializeAnimations();
    initializeFAB();
    initializeSocialCards();
    initializeScrollEffects();
    initializeImageLazyLoading();
    initializeGallery();
    initializeContactForm();
    initializeAnnotationTyping();
    if (!isMobile()) initializeCustomCursor();
});

// =============================================
// SCROLL REVEAL — hiện phần tử khi cuộn tới
// =============================================
function initializeScrollReveal() {
    // Thêm class reveal cho các phần tử cần animation vào
    const targets = [
        '.stat-item',
        '.gallery-item',
        '.social-card',
        '.contact-item',
        '.about-text',
        '.section-title',
    ];
    targets.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.classList.add('reveal');
            // Stagger: mỗi phần tử trễ thêm 80ms
            el.style.transitionDelay = (i * 80) + 'ms';
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// =============================================
// INTERSECTION OBSERVER (animate-fade-in)
// =============================================
function initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.profile-section').forEach(el => observer.observe(el));
}

// =============================================
// FLOATING ACTION BUTTON
// =============================================
function initializeFAB() {
    const fabContainer = document.querySelector('.fab-container');
    const fabMain      = document.querySelector('.fab-main');
    const fabOptions   = document.querySelectorAll('.fab-option');
    let isOpen = false;

    fabMain.addEventListener('click', function () {
        isOpen = !isOpen;
        fabContainer.classList.toggle('active', isOpen);
        fabMain.style.transform = isOpen ? 'scale(1.1) rotate(45deg)' : 'scale(1) rotate(0deg)';
    });

    fabOptions.forEach(option => {
        option.addEventListener('click', function (e) {
            e.stopPropagation();
            const action = this.dataset.action;
            if (action === 'share')    shareProfile();
            if (action === 'qr')       showQRCode();
            if (action === 'download') downloadVCard();
            isOpen = false;
            fabContainer.classList.remove('active');
            fabMain.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    document.addEventListener('click', function (e) {
        if (!fabContainer.contains(e.target) && isOpen) {
            isOpen = false;
            fabContainer.classList.remove('active');
            fabMain.style.transform = 'scale(1) rotate(0deg)';
        }
    });
}

// =============================================
// SOCIAL CARDS — click handler
// =============================================
function initializeSocialCards() {
    document.querySelectorAll('.social-card').forEach(card => {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const platform = this.dataset.platform;

            // Ripple click effect
            this.style.transform = 'translateY(-10px) scale(0.97)';
            setTimeout(() => { this.style.transform = ''; }, 200);

            switch (platform) {
                case 'Facebook':
                    window.open('https://www.facebook.com/share/1JhjwPfLEW/?mibextid=wwXIfr', '_blank');
                    break;
                case 'Zalo':
                    if (isMobile()) {
                        window.open('zalo://conversation?phone=0815771210');
                    } else {
                        showToast('Zalo: 0815771210 — Vui lòng mở ứng dụng Zalo để liên hệ');
                    }
                    break;
                case 'Discord':
                    window.open('https://discord.com/users/1211680761355440149', '_blank');
                    break;
                case 'Instagram':
                    window.open('https://instagram.com/hanlecongtu', '_blank');
                    break;
                case 'YouTube':
                    window.open('https://youtube.com/@JoyFul_Wolf', '_blank');
                    break;
                case 'TikTok':
                    window.open('https://tiktok.com/@joyful_wolf', '_blank');
                    break;
                case 'LinkedIn':
                    window.open('https://linkedin.com/in/legiahan', '_blank');
                    break;
                case 'Telegram':
                    window.open('https://t.me/hanlecongtu', '_blank');
                    break;
                case 'X':
                    window.open('https://x.com/hanlecongtu', '_blank');
                    break;
            }
        });
    });
}

// =============================================
// SCROLL PARALLAX — header
// =============================================
function initializeScrollEffects() {
    let ticking = false;
    function update() {
        const scrolled = window.pageYOffset;
        const header   = document.querySelector('.header');
        if (header) header.style.transform = `translateY(${scrolled * 0.3}px)`;
        ticking = false;
    }
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(update); ticking = true; }
    });
}

// =============================================
// LAZY LOADING
// =============================================
function initializeImageLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                obs.unobserve(img);
            }
        });
    });
    images.forEach(img => obs.observe(img));
}

// =============================================
// GALLERY — hover only (no lightbox click)
// =============================================
function initializeGallery() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.style.cursor = 'default';
    });
}

// =============================================
// CUSTOM CURSOR (desktop)
// =============================================
function initializeCustomCursor() {
    const dot   = document.createElement('div');
    const ring  = document.createElement('div');

    dot.style.cssText = `
        position:fixed; width:8px; height:8px;
        background:#FF6B9D; border-radius:50%;
        pointer-events:none; z-index:99999;
        transform:translate(-50%,-50%);
        transition:transform .1s ease;
    `;
    ring.style.cssText = `
        position:fixed; width:36px; height:36px;
        border:2px solid rgba(255,107,157,.5);
        border-radius:50%; pointer-events:none; z-index:99998;
        transform:translate(-50%,-50%);
        transition:left .12s ease, top .12s ease, width .2s ease, height .2s ease, border-color .2s ease;
    `;

    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = 0, my = 0;
    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left  = mx + 'px';
        dot.style.top   = my + 'px';
        ring.style.left = mx + 'px';
        ring.style.top  = my + 'px';
    });

    // Phóng to khi hover phần tử tương tác
    document.querySelectorAll('a, button, .social-card, .gallery-item, .stat-item, .contact-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            ring.style.width  = '60px';
            ring.style.height = '60px';
            ring.style.borderColor = 'rgba(255,217,61,.8)';
            dot.style.transform = 'translate(-50%,-50%) scale(1.8)';
        });
        el.addEventListener('mouseleave', () => {
            ring.style.width  = '36px';
            ring.style.height = '36px';
            ring.style.borderColor = 'rgba(255,107,157,.5)';
            dot.style.transform = 'translate(-50%,-50%) scale(1)';
        });
    });
}

// =============================================
// CONTACT FORM
// =============================================
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.textContent;
        btn.innerHTML = '<span class="loading-spinner"></span> Đang gửi...';
        btn.disabled = true;
        setTimeout(() => {
            showToast('Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.');
            form.reset();
            btn.textContent = orig;
            btn.disabled = false;
        }, 2000);
    });
}

// =============================================
// UTILITIES
// =============================================
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function showToast(message, duration = 3000) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<div style="display:flex;align-items:center;gap:10px"><i class="fas fa-info-circle"></i><span>${message}</span></div>`;
    toast.style.cssText = `
        position:fixed; top:20px; right:20px;
        background:linear-gradient(135deg,#4ECDC4,#44A08D);
        color:white; padding:15px 22px; border-radius:14px;
        box-shadow:0 10px 30px rgba(0,0,0,.25); z-index:10000;
        transform:translateX(420px); transition:transform .35s cubic-bezier(.34,1.2,.64,1);
        max-width:320px; font-family:'Poppins',sans-serif; font-size:.9rem;
    `;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.transform = 'translateX(0)'; }, 50);
    setTimeout(() => {
        toast.style.transform = 'translateX(420px)';
        setTimeout(() => toast.remove(), 350);
    }, duration);
}

// =============================================
// FAB ACTIONS
// =============================================
function shareProfile() {
    if (navigator.share) {
        navigator.share({
            title: 'Lê Gia Hân — Danh Thiếp Điện Tử',
            text: 'Kết nối với tôi qua danh thiếp điện tử!',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('Đã sao chép liên kết vào clipboard!');
        });
    }
}

function showQRCode() {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="background:white;padding:32px;border-radius:24px;text-align:center;max-width:300px;position:relative;box-shadow:0 24px 60px rgba(0,0,0,.3)">
            <button id="qr-close" style="position:absolute;top:14px;right:18px;background:none;border:none;font-size:22px;cursor:pointer;color:#999">&times;</button>
            <h3 style="font-family:'Poppins',sans-serif;margin-bottom:16px;color:#333">Quét mã QR</h3>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.href)}" alt="QR Code" style="border-radius:12px">
            <p style="font-family:'Poppins',sans-serif;margin-top:12px;color:#666;font-size:.85rem">Quét để truy cập danh thiếp điện tử</p>
        </div>
    `;
    modal.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,.8);
        display:flex;align-items:center;justify-content:center;
        z-index:10000;animation:fadeIn .3s ease;
    `;
    document.body.appendChild(modal);
    modal.querySelector('#qr-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function downloadVCard() {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = 'image/5.jpg';

    img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width  = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext('2d').drawImage(img, 0, 0);
        const base64 = canvas.toDataURL('image/jpeg', 0.85).split(',')[1];
        buildAndDownloadVCard(base64);
    };
    img.onerror = function () { buildAndDownloadVCard(null); };
}

function buildAndDownloadVCard(base64) {
    const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:Lê Gia Hân',
        'ORG:Digital Marketing Specialist',
        'TEL;TYPE=CELL:+84815771210',
        'EMAIL:hanlecongtu@gmail.com',
        `URL:${window.location.href}`,
        'NOTE:Chuyên gia Marketing số\\, Content Creator và Influencer',
    ];
    if (base64) lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${base64}`);
    lines.push('END:VCARD');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard' });
    const url  = window.URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'Le-Gia-Han-Contact.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    showToast('Đã tải xuống thông tin liên hệ!');
}

// =============================================
// PWA Service Worker (optional)
// =============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}

// =============================================
// ANNOTATION AUTO-TYPING (xoay vòng nhiều câu)
// =============================================
function initializeAnnotationTyping() {
    const el = document.getElementById('annotationText');
    if (!el) return;

    const messages = [
        'Chào một ngày mới! ☀️',
        'Sẵn sàng hợp tác! 🤝',
        'Content Creator 🎨',
        'Digital Marketing 📱',
        'Luôn sáng tạo! ✨',
        'Hãy kết nối nhé! 💬',
        'Influencer 🌟',
        'Yêu thích chia sẻ! 💖',
    ];

    let msgIdx  = 0;
    let charIdx = 0;
    let isDeleting = false;
    let isPaused   = false;

    function tick() {
        const current = messages[msgIdx];

        if (!isDeleting) {
            // Đang gõ thêm
            charIdx++;
            el.textContent = current.slice(0, charIdx);

            if (charIdx === current.length) {
                // Dừng 1.8s rồi xoá
                isPaused = true;
                setTimeout(() => { isPaused = false; isDeleting = true; loop(); }, 1800);
                return;
            }
        } else {
            // Đang xoá
            charIdx--;
            el.textContent = current.slice(0, charIdx);

            if (charIdx === 0) {
                isDeleting = false;
                msgIdx = (msgIdx + 1) % messages.length;
                // Dừng 400ms trước khi gõ câu mới
                setTimeout(loop, 400);
                return;
            }
        }
        loop();
    }

    function loop() {
        if (isPaused) return;
        const speed = isDeleting ? 45 : 75;
        setTimeout(tick, speed);
    }

    loop();
}
