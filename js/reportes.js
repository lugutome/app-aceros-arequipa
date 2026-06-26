/* ============================================
   Aceros Arequipa – JS de Pantalla Reportes
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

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
        { id: 'predEmisiones', target: 118400, suffix: '', prefix: '' },
        { id: 'predEnergia', target: 845120, suffix: '', prefix: '' },
        { id: 'predAgua', target: 1180000, suffix: '', prefix: '' }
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

    // Special animation for Probabilidad KPI
    const predIncidentes = document.getElementById('predIncidentes');
    if (predIncidentes) {
        const valEl = predIncidentes.querySelector('.kpi-card__value');
        if (valEl) {
            valEl.textContent = '0%';
            setTimeout(() => {
                animateCounter(valEl, 18, '%', '');
            }, 100);
        }
    }

    /* ---- Animate Radial Gauge ---- */
    const animateGauge = () => {
        const gaugeCircle = document.getElementById('metaGaugeCircle');
        if (gaugeCircle) {
            const radius = 32;
            const circumference = 2 * Math.PI * radius; // 201.06
            const percent = 62;
            gaugeCircle.setAttribute('stroke-dasharray', `${circumference}`);
            gaugeCircle.setAttribute('stroke-dashoffset', `${circumference}`);
            setTimeout(() => {
                gaugeCircle.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                gaugeCircle.setAttribute('stroke-dashoffset', `${circumference - (circumference * percent / 100)}`);
            }, 300);
        }
    };

    /* ---- Draw Projection Scenarios Line Chart ---- */
    const drawProjectionChart = () => {
        const realPath = document.querySelector('.projection-real');
        const optPath = document.querySelector('.projection-optimista');
        const metaPath = document.querySelector('.projection-meta');
        const pesPath = document.querySelector('.projection-pesimista');
        
        if (!realPath || !optPath || !metaPath || !pesPath) return;

        // width 320, height 150. Spacing = 320 / 7 = 45.7px
        // Y scale: max 200K
        const realPoints = [
            { x: 0,   y: 150 * (1 - 135000 / 200000) }, // May (Actual)
            { x: 46,  y: 150 * (1 - 118400 / 200000) }  // Jun (Pred)
        ];

        const optPoints = [
            { x: 46,  y: 150 * (1 - 118400 / 200000) }, // Jun
            { x: 91,  y: 150 * (1 - 110000 / 200000) }, // Jul
            { x: 137, y: 150 * (1 - 101000 / 200000) }, // Ago
            { x: 183, y: 150 * (1 - 92000 / 200000) },  // Sep
            { x: 228, y: 150 * (1 - 85000 / 200000) },  // Oct
            { x: 274, y: 150 * (1 - 78000 / 200000) },  // Nov
            { x: 320, y: 150 * (1 - 70000 / 200000) }   // Dic
        ];

        const metaPoints = [
            { x: 46,  y: 150 * (1 - 118400 / 200000) },
            { x: 91,  y: 150 * (1 - 114000 / 200000) },
            { x: 137, y: 150 * (1 - 110000 / 200000) },
            { x: 183, y: 150 * (1 - 105000 / 200000) },
            { x: 228, y: 150 * (1 - 100000 / 200000) },
            { x: 274, y: 150 * (1 - 95000 / 200000) },
            { x: 320, y: 150 * (1 - 90000 / 200000) }
        ];

        const pesPoints = [
            { x: 46,  y: 150 * (1 - 118400 / 200000) },
            { x: 91,  y: 150 * (1 - 124000 / 200000) },
            { x: 137, y: 150 * (1 - 132000 / 200000) },
            { x: 183, y: 150 * (1 - 141000 / 200000) },
            { x: 228, y: 150 * (1 - 148000 / 200000) },
            { x: 274, y: 150 * (1 - 160000 / 200000) },
            { x: 320, y: 150 * (1 - 172000 / 200000) }
        ];

        // Draw Real Line
        realPath.setAttribute('d', `M ${realPoints[0].x} ${realPoints[0].y} L ${realPoints[1].x} ${realPoints[1].y}`);

        // Draw projections
        let optD = `M ${optPoints[0].x} ${optPoints[0].y}`;
        let metaD = `M ${metaPoints[0].x} ${metaPoints[0].y}`;
        let pesD = `M ${pesPoints[0].x} ${pesPoints[0].y}`;

        for (let i = 1; i < optPoints.length; i++) {
            optD += ` L ${optPoints[i].x} ${optPoints[i].y}`;
            metaD += ` L ${metaPoints[i].x} ${metaPoints[i].y}`;
            pesD += ` L ${pesPoints[i].x} ${pesPoints[i].y}`;
        }

        optPath.setAttribute('d', optD);
        metaPath.setAttribute('d', metaD);
        pesPath.setAttribute('d', pesD);

        // Animate paths
        const animatePath = (path) => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
            requestAnimationFrame(() => {
                path.style.strokeDashoffset = '0';
            });
        };

        animatePath(realPath);
        animatePath(optPath);
        animatePath(metaPath);
        animatePath(pesPath);
    };

    /* ---- Draw Monthly Evolution Line Chart (Bottom right) ---- */
    const drawEvolutionChart = () => {
        const emissionsPath = document.querySelector('.evol-emisiones');
        const consumptionPath = document.querySelector('.evol-consumo');
        const incidentsPath = document.querySelector('.evol-incidentes');

        if (!emissionsPath || !consumptionPath || !incidentsPath) return;

        // Width 360, height 140. Spacing = 360 / 11 = 32.7px
        // Y scale for emissions/consumption: max 200K
        // Y scale for incidents (right axis): max 40
        const pointsCount = 12;
        const spacing = 360 / (pointsCount - 1);

        // Simulated values over 12 months (Jun 24 to May 25)
        const emissionsVals = [142000, 138000, 134000, 140000, 135000, 139000, 130000, 136000, 132000, 138000, 130000, 135000];
        const consumptionVals = [82000, 85000, 78000, 92000, 84000, 88000, 80000, 86000, 82000, 90000, 82000, 89241];
        const incidentsVals = [24, 28, 22, 18, 14, 19, 12, 16, 11, 15, 14, 22]; // mapped to 40 max

        let emD = `M 0 ${140 * (1 - emissionsVals[0]/200000)}`;
        let coD = `M 0 ${140 * (1 - consumptionVals[0]/200000)}`;
        let inD = `M 0 ${140 * (1 - incidentsVals[0]/40)}`;

        for (let i = 1; i < pointsCount; i++) {
            const x = i * spacing;
            emD += ` L ${x} ${140 * (1 - emissionsVals[i]/200000)}`;
            coD += ` L ${x} ${140 * (1 - consumptionVals[i]/200000)}`;
            inD += ` L ${x} ${140 * (1 - incidentsVals[i]/40)}`;
        }

        emissionsPath.setAttribute('d', emD);
        consumptionPath.setAttribute('d', coD);
        incidentsPath.setAttribute('d', inD);

        // Animate paths
        const animatePath = (path) => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.style.transition = 'stroke-dashoffset 1.5s ease-out 0.2s';
            requestAnimationFrame(() => {
                path.style.strokeDashoffset = '0';
            });
        };

        animatePath(emissionsPath);
        animatePath(consumptionPath);
        animatePath(incidentsPath);
    };

    /* ---- Initialize ---- */
    animateGauge();
    drawProjectionChart();
    drawEvolutionChart();

});
