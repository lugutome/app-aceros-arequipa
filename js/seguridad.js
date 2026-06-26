/* ============================================
   Aceros Arequipa – JS de Pantalla Seguridad
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Animate Donut Chart ---- */
    const donutCircles = document.querySelectorAll('.donut-segment');
    const animateDonut = () => {
        donutCircles.forEach(circle => {
            const target = parseFloat(circle.dataset.target);
            const circumference = parseFloat(circle.getAttribute('stroke-dasharray').split(',')[0]);
            circle.style.transition = 'stroke-dashoffset 1.2s ease';
            circle.setAttribute('stroke-dashoffset', circumference - (circumference * target / 100));
        });
    };

    /* ---- Animate Cumplimiento por Área Progress Bars ---- */
    const animateProgressBars = () => {
        document.querySelectorAll('.meta-item__bar-fill').forEach(bar => {
            const target = bar.dataset.width;
            setTimeout(() => {
                bar.style.width = target + '%';
            }, 300);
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
        { id: 'kpiIncidentes', target: 18, suffix: '', prefix: '' },
        { id: 'kpiAlertasPreventivas', target: 123, suffix: '', prefix: '' },
        { id: 'kpiPersonalPlanta', target: 1248, suffix: '', prefix: '' },
        { id: 'kpiDiasSinAccidentes', target: 14, suffix: '', prefix: '' }
    ];

    kpiCards.forEach(card => {
        const cardEl = document.getElementById(card.id);
        if (cardEl) {
            const valEl = cardEl.querySelector('.kpi-card__value');
            if (valEl) {
                valEl.textContent = '0';
                setTimeout(() => {
                    animateCounter(valEl, card.target, card.suffix, card.prefix);
                }, 100);
            }
        }
    });

    // Special animation for IA Predictiva KPI
    const iaPredictivaKpi = document.getElementById('kpiIAPredictiva');
    if (iaPredictivaKpi) {
        const valEl = iaPredictivaKpi.querySelector('.kpi-card__value');
        if (valEl) {
            valEl.textContent = '0%';
            setTimeout(() => {
                animateCounter(valEl, 23, '%', '');
            }, 100);
        }
    }

    /* ---- Live Camera Detection Bounding Boxes Ficker effect ---- */
    const flickerBoundingBoxes = () => {
        const boxes = document.querySelectorAll('.thumb-bounding-box');
        setInterval(() => {
            boxes.forEach(box => {
                // Subtle opacity shift to simulate AI tracking box flicker
                const randOpacity = 0.7 + Math.random() * 0.3;
                box.style.borderColor = box.classList.contains('bounding-box--red') 
                    ? `rgba(239, 68, 68, ${randOpacity})`
                    : `rgba(234, 179, 8, ${randOpacity})`;
                box.style.backgroundColor = box.classList.contains('bounding-box--red')
                    ? `rgba(239, 68, 68, ${randOpacity * 0.15})`
                    : `rgba(234, 179, 8, ${randOpacity * 0.15})`;
            });
        }, 800);
    };

    /* ---- Initialize ---- */
    animateDonut();
    animateProgressBars();
    flickerBoundingBoxes();

});
