/* ============================================
   Aceros Arequipa – JS de Pantalla Alertas
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ---- Animate Counter Numbers for Bottom Summary Cards ---- */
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

    // Find and animate numbers in summary cards
    const summaryCards = document.querySelectorAll('.alert-summary-card');
    summaryCards.forEach(card => {
        const numberEl = card.querySelector('.summary-number');
        if (numberEl) {
            const targetVal = parseInt(numberEl.textContent);
            numberEl.textContent = '0';
            setTimeout(() => {
                animateCounter(numberEl, targetVal);
            }, 100);
        }
    });

    /* ---- Active states for Timescale Toggle Buttons ---- */
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('toggle-btn--active'));
            btn.classList.add('toggle-btn--active');
            console.log('Timescale changed to:', btn.textContent);
        });
    });

    /* ---- Table Row Filtering based on Severity Buttons ---- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const tableRows = document.querySelectorAll('#alertsTableBody tr');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state class on filter buttons
            filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
            btn.classList.add('filter-btn--active');

            const filterId = btn.id; // e.g., filterTodas, filterCriticas
            let targetSeverity = '';
            if (filterId === 'filterCriticas') targetSeverity = 'critica';
            else if (filterId === 'filterAltas') targetSeverity = 'alta';
            else if (filterId === 'filterMedias') targetSeverity = 'media';
            else if (filterId === 'filterBajas') targetSeverity = 'baja';

            // Filter table rows
            tableRows.forEach(row => {
                const rowSeverity = row.dataset.severity;
                if (!targetSeverity || rowSeverity === targetSeverity) {
                    row.style.display = '';
                    row.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

});
