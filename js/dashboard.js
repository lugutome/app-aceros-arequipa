/* ============================================
   Aceros Arequipa – Dashboard JS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Sidebar active state ---- */
    const navItems = document.querySelectorAll('.sidebar__nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    /* ---- Animate donut on scroll ---- */
    const donutCircles = document.querySelectorAll('.donut-segment');
    const animateDonut = () => {
        donutCircles.forEach(circle => {
            const target = parseFloat(circle.dataset.target);
            const circumference = parseFloat(circle.getAttribute('stroke-dasharray').split(',')[0]);
            circle.style.transition = 'stroke-dashoffset 1.2s ease';
            circle.setAttribute('stroke-dashoffset', circumference - (circumference * target / 100));
        });
    };

    /* ---- Animate progress bars ---- */
    const animateProgressBars = () => {
        document.querySelectorAll('.meta-item__bar-fill').forEach(bar => {
            const target = bar.dataset.width;
            setTimeout(() => {
                bar.style.width = target + '%';
            }, 300);
        });
    };

    /* ---- Animate counters ---- */
    const animateCounter = (el, target, duration = 1200) => {
        const start = 0;
        const startTime = performance.now();
        const isFloat = String(target).includes('.');

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = start + (target - start) * eased;

            if (isFloat) {
                el.textContent = current.toFixed(1);
            } else {
                el.textContent = Math.round(current).toLocaleString('es-PE');
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    };

    const counterElements = document.querySelectorAll('[data-counter]');
    counterElements.forEach(el => {
        const target = parseFloat(el.dataset.counter.replace(/,/g, ''));
        animateCounter(el, target);
    });

    /* ---- IA Predictiva mini-chart ---- */
    const iaChartSvg = document.getElementById('iaChart');
    if (iaChartSvg) {
        const data = [18, 22, 19, 25, 20, 23, 21, 24, 23];
        const width = 200;
        const height = 50;
        const padding = 4;
        const stepX = (width - padding * 2) / (data.length - 1);
        const maxVal = Math.max(...data);
        const minVal = Math.min(...data);
        const range = maxVal - minVal || 1;

        let points = data.map((val, i) => {
            const x = padding + i * stepX;
            const y = height - padding - ((val - minVal) / range) * (height - padding * 2);
            return `${x},${y}`;
        }).join(' ');

        // Gradient area
        const areaPoints = `${padding},${height - padding} ${points} ${padding + (data.length - 1) * stepX},${height - padding}`;

        iaChartSvg.innerHTML = `
            <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#22C55E" stop-opacity=".25"/>
                    <stop offset="100%" stop-color="#22C55E" stop-opacity=".02"/>
                </linearGradient>
            </defs>
            <polygon points="${areaPoints}" fill="url(#chartGrad)"/>
            <polyline points="${points}" fill="none" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="${padding + (data.length - 1) * stepX}" cy="${height - padding - ((data[data.length - 1] - minVal) / range) * (height - padding * 2)}" r="3" fill="#22C55E"/>
        `;
    }

    /* ---- IA Gauge animation ---- */
    const gaugeCircle = document.getElementById('iaGaugeCircle');
    if (gaugeCircle) {
        const radius = 24;
        const circumference = 2 * Math.PI * radius;
        const percent = 23;
        gaugeCircle.setAttribute('stroke-dasharray', `${circumference}`);
        gaugeCircle.setAttribute('stroke-dashoffset', `${circumference}`);
        setTimeout(() => {
            gaugeCircle.style.transition = 'stroke-dashoffset 1.5s ease';
            gaugeCircle.setAttribute('stroke-dashoffset', `${circumference - (circumference * percent / 100)}`);
        }, 500);
    }

    /* ---- Initialize animations ---- */
    animateDonut();
    animateProgressBars();

    /* ---- Tooltip-like hover on KPI cards ---- */
    document.querySelectorAll('.kpi-card').forEach(card => {
        card.style.cursor = 'pointer';
    });

});
