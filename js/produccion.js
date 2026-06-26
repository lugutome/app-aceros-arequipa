/* ============================================
   Aceros Arequipa – JS de Pantalla de Producción
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Sidebar Navigation Link Clicks (Visual State) ---- */
    const navItems = document.querySelectorAll('.sidebar__nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Let the natural href link work, but show active class momentarily
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    /* ---- User Menu Interaction ---- */
    const sidebarUser = document.getElementById('sidebarUser');
    if (sidebarUser) {
        sidebarUser.addEventListener('click', () => {
            console.log('User profile clicked');
            // Toggle dropdown logic could go here if needed
        });
    }

    /* ---- Animate Donut Chart ---- */
    const donutCircles = document.querySelectorAll('.donut-segment');
    const animateDonut = () => {
        donutCircles.forEach(circle => {
            const target = parseFloat(circle.dataset.target);
            const circumference = parseFloat(circle.getAttribute('stroke-dasharray').split(',')[0]);
            circle.style.transition = 'stroke-dashoffset 1.2s ease';
            // Circumference - (circumference * target / 100)
            circle.setAttribute('stroke-dashoffset', circumference - (circumference * target / 100));
        });
    };

    /* ---- Animate Bar Chart (Energía) ---- */
    const animateBarChart = () => {
        document.querySelectorAll('.bar-fill').forEach(bar => {
            const targetHeight = bar.dataset.height;
            setTimeout(() => {
                bar.style.height = targetHeight + '%';
            }, 200);
        });
    };

    /* ---- Animate Counter Numbers ---- */
    const animateCounter = (el, target, suffix = '', prefix = '', duration = 1200) => {
        const start = 0;
        const startTime = performance.now();
        const isFloat = String(target).includes('.');

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            const current = start + (target - start) * eased;

            let formattedVal = '';
            if (isFloat) {
                formattedVal = current.toFixed(1);
            } else {
                formattedVal = Math.round(current).toLocaleString('es-PE');
            }

            el.textContent = `${prefix}${formattedVal}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    };

    // Auto-discover counters in KPI Cards
    const kpiCards = [
        { id: 'kpiProduccionTotal', target: 15340, suffix: '', prefix: '' },
        { id: 'kpiEficienciaPromedio', target: 89.4, suffix: '%', prefix: '' },
        { id: 'kpiConsumoEnergia', target: 58.1, suffix: '', prefix: '' },
        { id: 'kpiTiempoParada', target: 2.6, suffix: '%', prefix: '' }
    ];

    kpiCards.forEach(card => {
        const cardEl = document.getElementById(card.id);
        if (cardEl) {
            const valEl = cardEl.querySelector('.kpi-card__value');
            if (valEl) {
                // Clear default text and animate
                valEl.textContent = '0';
                setTimeout(() => {
                    animateCounter(valEl, card.target, card.suffix, card.prefix);
                }, 100);
            }
        }
    });

    /* ---- Draw and Animate Line Chart (Producción por hora) ---- */
    const drawLineChart = () => {
        const pathLine = document.querySelector('.line-chart-path');
        const pathBg = document.querySelector('.line-chart-path-bg');
        if (!pathLine || !pathBg) return;

        // X coordinate spacing: width 540 / 12 intervals = 45px
        // Y coordinate: height 180 * (1 - percentDecimal)
        const points = [
            { x: 0,   y: 180 * (1 - 0.50) },  // 00:00 (1000 ton)
            { x: 45,  y: 180 * (1 - 0.52) },  // 02:00
            { x: 90,  y: 180 * (1 - 0.625) }, // 04:00 (1250 ton)
            { x: 135, y: 180 * (1 - 0.60) },  // 06:00
            { x: 180, y: 180 * (1 - 0.58) },  // 08:00
            { x: 225, y: 180 * (1 - 0.705) }, // 10:00 (1410 ton - Active)
            { x: 270, y: 180 * (1 - 0.60) },  // 12:00
            { x: 315, y: 180 * (1 - 0.54) },  // 14:00
            { x: 360, y: 180 * (1 - 0.63) },  // 16:00
            { x: 405, y: 180 * (1 - 0.685) }, // 18:00
            { x: 450, y: 180 * (1 - 0.605) }, // 20:00
            { x: 495, y: 180 * (1 - 0.67) },  // 22:00
            { x: 540, y: 180 * (1 - 0.685) }  // 24:00
        ];

        // Construct line path (straight segments)
        let lineD = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            lineD += ` L ${points[i].x} ${points[i].y}`;
        }

        // Construct background area path
        const bgD = `${lineD} L ${points[points.length - 1].x} 180 L ${points[0].x} 180 Z`;

        // Set paths
        pathLine.setAttribute('d', lineD);
        pathBg.setAttribute('d', bgD);

        // Animate Line Drawing via Dash Offset
        const lineLength = pathLine.getTotalLength();
        pathLine.style.strokeDasharray = lineLength;
        pathLine.style.strokeDashoffset = lineLength;
        pathLine.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
        
        pathBg.style.opacity = '0';
        pathBg.style.transition = 'opacity 0.8s ease 1.0s';

        // Trigger animation
        requestAnimationFrame(() => {
            pathLine.style.strokeDashoffset = '0';
            pathBg.style.opacity = '1';
        });
    };

    /* ---- Line Chart Markers Tooltip Interaction ---- */
    const markers = document.querySelectorAll('.chart-marker');
    markers.forEach(marker => {
        marker.addEventListener('mouseenter', () => {
            // Remove active class from all markers
            markers.forEach(m => m.classList.remove('active'));
            marker.classList.add('active');
            
            // Adjust projection line to match marker position
            const projectionLine = document.querySelector('.tooltip-projection-line');
            if (projectionLine) {
                projectionLine.style.left = marker.style.left;
                projectionLine.style.height = marker.style.bottom;
            }
        });
    });

    /* ---- Initialize animations ---- */
    drawLineChart();
    animateDonut();
    animateBarChart();

});
