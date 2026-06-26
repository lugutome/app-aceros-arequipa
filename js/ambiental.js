/* ============================================
   Aceros Arequipa – JS de Pantalla Ambiental
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Animate Meta Progress Bars ---- */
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
        { id: 'kpiEmisionesCO2', target: 132540, suffix: '', prefix: '' },
        { id: 'kpiConsumoEnergia', target: 892410, suffix: '', prefix: '' },
        { id: 'kpiConsumoAgua', target: 1245680, suffix: '', prefix: '' }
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

    // Special animation for Residuos Aprovechados KPI
    const residuosKpi = document.getElementById('kpiResiduosAprovechados');
    if (residuosKpi) {
        const valEl = residuosKpi.querySelector('.kpi-card__value');
        if (valEl) {
            valEl.textContent = '0%';
            setTimeout(() => {
                animateCounter(valEl, 87.3, '%', '');
            }, 100);
        }
    }

    // Special animation for ESG Index KPI
    const esgKpi = document.getElementById('kpiIndiceESG');
    if (esgKpi) {
        const valEl = esgKpi.querySelector('.kpi-card__value');
        if (valEl) {
            valEl.textContent = '0/100';
            setTimeout(() => {
                animateCounter(valEl, 72, '/100', '');
            }, 100);
        }
    }

    /* ---- Draw Carbon Footprint Line Chart ---- */
    const drawCarbonChart = () => {
        const realPath = document.querySelector('.carbon-real-path');
        const goalPath = document.querySelector('.carbon-goal-path');
        if (!realPath || !goalPath) return;

        // width 320, height 150. Max value 200K
        const realPoints = [
            { x: 0,   y: 150 * (1 - 106000 / 200000) }, // Ene
            { x: 29,  y: 150 * (1 - 118000 / 200000) }, // Feb
            { x: 58,  y: 150 * (1 - 114000 / 200000) }, // Mar
            { x: 87,  y: 150 * (1 - 128000 / 200000) }, // Abr
            { x: 116, y: 150 * (1 - 132000 / 200000) }, // May
            { x: 145, y: 150 * (1 - 127000 / 200000) }, // Jun
            { x: 174, y: 150 * (1 - 136000 / 200000) }, // Jul
            { x: 203, y: 150 * (1 - 132000 / 200000) }, // Ago
            { x: 232, y: 150 * (1 - 138000 / 200000) }, // Sep
            { x: 261, y: 150 * (1 - 134000 / 200000) }, // Oct
            { x: 290, y: 150 * (1 - 130000 / 200000) }, // Nov
            { x: 320, y: 150 * (1 - 146000 / 200000) }  // Dic
        ];

        const goalPoints = [
            { x: 0,   y: 150 * (1 - 100000 / 200000) },
            { x: 29,  y: 150 * (1 - 103000 / 200000) },
            { x: 58,  y: 150 * (1 - 100000 / 200000) },
            { x: 87,  y: 150 * (1 - 96000 / 200000) },
            { x: 116, y: 150 * (1 - 102000 / 200000) },
            { x: 145, y: 150 * (1 - 105000 / 200000) },
            { x: 174, y: 150 * (1 - 108000 / 200000) },
            { x: 203, y: 150 * (1 - 110000 / 200000) },
            { x: 232, y: 150 * (1 - 114000 / 200000) },
            { x: 261, y: 150 * (1 - 116000 / 200000) },
            { x: 290, y: 150 * (1 - 114000 / 200000) },
            { x: 320, y: 150 * (1 - 122000 / 200000) }
        ];

        let realD = `M ${realPoints[0].x} ${realPoints[0].y}`;
        for (let i = 1; i < realPoints.length; i++) {
            realD += ` L ${realPoints[i].x} ${realPoints[i].y}`;
        }
        realPath.setAttribute('d', realD);

        let goalD = `M ${goalPoints[0].x} ${goalPoints[0].y}`;
        for (let i = 1; i < goalPoints.length; i++) {
            goalD += ` L ${goalPoints[i].x} ${goalPoints[i].y}`;
        }
        goalPath.setAttribute('d', goalD);

        // Animate Real Line drawing
        const realLength = realPath.getTotalLength();
        realPath.style.strokeDasharray = realLength;
        realPath.style.strokeDashoffset = realLength;
        realPath.style.transition = 'stroke-dashoffset 1.5s ease-out';
        
        requestAnimationFrame(() => {
            realPath.style.strokeDashoffset = '0';
        });
    };

    /* ---- Draw Prediction Line Chart ---- */
    const drawPredictionChart = () => {
        const realPath = document.querySelector('.pred-real-path');
        const predPath = document.querySelector('.pred-prediction-path');
        if (!realPath || !predPath) return;

        // width 200, height 80
        // Real: Actual (index 0) to Sem 1 (index 1)
        // Pred: Sem 1 (index 1) to Sem 4 (index 4)
        const points = [
            { x: 0,   y: 60 }, // Actual
            { x: 50,  y: 55 }, // Sem 1
            { x: 100, y: 35 }, // Sem 2
            { x: 150, y: 58 }, // Sem 3
            { x: 200, y: 40 }  // Sem 4
        ];

        const realD = `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
        realPath.setAttribute('d', realD);

        const predD = `M ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y} L ${points[4].x} ${points[4].y}`;
        predPath.setAttribute('d', predD);

        // Animate paths drawing
        const predLength = predPath.getTotalLength();
        predPath.style.strokeDasharray = predLength;
        predPath.style.strokeDashoffset = predLength;
        predPath.style.transition = 'stroke-dashoffset 1.2s ease-out 0.3s';

        requestAnimationFrame(() => {
            predPath.style.strokeDashoffset = '0';
        });
    };

    /* ---- Initialize ---- */
    animateProgressBars();
    drawCarbonChart();
    drawPredictionChart();

});
