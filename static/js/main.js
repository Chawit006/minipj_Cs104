/* ============================================================
   NEXUS ESPORTS — Main JavaScript (Premium Gaming UI)
   CS104 Introduction to Database
   ============================================================ */

function confirmDelete(itemName) {
    return confirm(`Are you sure you want to delete "${itemName}"?\n\nThis action cannot be undone.`);
}

document.addEventListener('DOMContentLoaded', function () {

    // ------------------------------------------------------------------
    // Auto-hide flash messages after 4 seconds
    // ------------------------------------------------------------------
    document.querySelectorAll('.flash-message').forEach(function (alert) {
        setTimeout(function () {
            alert.style.opacity = '0';
            alert.style.transform = 'translateX(20px)';
            alert.style.transition = 'all 0.4s ease';
            setTimeout(function () {
                if (alert.parentNode) alert.parentNode.removeChild(alert);
            }, 400);
        }, 4000);
    });

    // ------------------------------------------------------------------
    // Search debounce — 500ms then auto-submit
    // ------------------------------------------------------------------
    var searchInput = document.getElementById('search');
    if (searchInput) {
        var debounceTimer;
        searchInput.addEventListener('input', function () {
            clearTimeout(debounceTimer);
            var form = this.closest('form');
            if (form) {
                debounceTimer = setTimeout(function () { form.submit(); }, 500);
            }
        });
    }

    // ------------------------------------------------------------------
    // Sidebar active link highlighting
    // ------------------------------------------------------------------
    var currentPath = window.location.pathname;
    document.querySelectorAll('.sidebar-link').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href && href !== '/' && currentPath.startsWith(href)) {
            link.classList.add('active');
        } else if (href === '/' && currentPath === '/') {
            link.classList.add('active');
        }
    });

    // ------------------------------------------------------------------
    // Money/KDA input formatting
    // ------------------------------------------------------------------
    document.querySelectorAll('input[name="prize_pool"], input[name="salary"]').forEach(function (input) {
        input.addEventListener('blur', function () {
            var val = parseFloat(this.value);
            if (!isNaN(val)) this.value = val.toFixed(2);
        });
    });
    var kdaInput = document.querySelector('input[name="kda"]');
    if (kdaInput) {
        kdaInput.addEventListener('blur', function () {
            var val = parseFloat(this.value);
            if (!isNaN(val)) this.value = val.toFixed(2);
        });
    }

    // ------------------------------------------------------------------
    // Date constraints
    // ------------------------------------------------------------------
    var startDate = document.getElementById('start_date');
    var endDate   = document.getElementById('end_date');
    if (startDate && endDate) {
        startDate.addEventListener('change', function () {
            if (endDate.value && endDate.value < startDate.value) endDate.value = startDate.value;
            endDate.min = startDate.value;
        });
        if (startDate.value) endDate.min = startDate.value;
    }

    // ------------------------------------------------------------------
    // Clickable table rows
    // ------------------------------------------------------------------
    document.querySelectorAll('tr[data-href]').forEach(function (row) {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function (e) {
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' ||
                e.target.closest('a') || e.target.closest('button') || e.target.closest('form')) return;
            window.location.href = row.getAttribute('data-href');
        });
    });

    // ------------------------------------------------------------------
    // Animated stat counters (IntersectionObserver)
    // ------------------------------------------------------------------
    function animateCount(el, target, duration) {
        let start = null;
        const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
        };
        requestAnimationFrame(step);
    }
    document.querySelectorAll('[data-count]').forEach(function (el) {
        const target = parseInt(el.getAttribute('data-count'));
        if (isNaN(target)) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(el, target, 2000);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.1 });
        observer.observe(el);
    });

    // ------------------------------------------------------------------
    // Scroll-triggered entrance animations
    // ------------------------------------------------------------------
    const entranceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up-enter');
                entranceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = '0';
        entranceObserver.observe(el);
    });

    // ------------------------------------------------------------------
    // Smooth scrolling for anchor links
    // ------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ------------------------------------------------------------------
    // Like button pulse animation on click
    // ------------------------------------------------------------------
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => { this.style.transform = ''; }, 150);
        });
    });

    // ------------------------------------------------------------------
    // Comment textarea auto-resize
    // ------------------------------------------------------------------
    document.querySelectorAll('.comment-input').forEach(textarea => {
        textarea.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 200) + 'px';
        });
    });

    // ------------------------------------------------------------------
    // Win rate bar animation on page load
    // ------------------------------------------------------------------
    document.querySelectorAll('.win-bar-fill').forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.transition = 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
            bar.style.width = targetWidth;
        }, 300);
    });

});
