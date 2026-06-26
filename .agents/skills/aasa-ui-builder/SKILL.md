---
name: AASA EcoSteel UI Builder
description: Skill para construir nuevas pantallas del proyecto Aceros Arequipa (AASA) - EcoSteel Data Hub. Define la estructura de archivos, sistema de diseño, patrones de componentes, convenciones de nombrado y reglas de implementación para mantener coherencia visual y técnica en todas las pantallas.
---

# AASA EcoSteel UI Builder

Este skill define las reglas, patrones y convenciones para construir nuevas pantallas dentro del proyecto **Aceros Arequipa – EcoSteel Data Hub**. Sigue esta guía estrictamente para garantizar coherencia visual y estructural.

---

## 1. Estructura del Proyecto

```
AASA/
├── css/
│   ├── styles.css              ← Login (pantallas públicas)
│   └── dashboard.css           ← Dashboard (pantallas internas)
│   └── <nombre-pantalla>.css   ← CSS dedicado por pantalla
├── img/
│   └── logo-aceros-arequipa.jpg
│   └── <otros-assets>.png|jpg|svg
├── js/
│   ├── app.js                  ← Login
│   └── dashboard.js            ← Dashboard
│   └── <nombre-pantalla>.js    ← JS dedicado por pantalla
├── mockups/                    ← Imágenes de referencia de diseño
├── index.html                  ← Login / Página de inicio de sesión
├── dashboard.html              ← Dashboard Ejecutivo
└── <nombre-pantalla>.html      ← Nuevas pantallas
```

### Reglas de archivos

- **Un CSS dedicado por pantalla**: `css/<nombre-pantalla>.css`
- **Un JS dedicado por pantalla**: `js/<nombre-pantalla>.js`
- **Un HTML por pantalla** en la raíz del proyecto
- **Imágenes** siempre en `img/`, nunca inline base64 (excepto íconos SVG)
- **Mockups de referencia** van en `mockups/` y no se enlazan desde el HTML
- Nombres de archivo en **kebab-case**: `seguridad-laboral.css`, `seguridad-laboral.js`

---

## 2. Sistema de Diseño (Design Tokens)

Todas las pantallas internas (post-login) **deben** reutilizar los mismos tokens CSS definidos en `:root`. Copiar este bloque al inicio de cada CSS nuevo de pantalla interna:

### Tipografía

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
--ff: 'Inter', system-ui, sans-serif;
```

- **Fuente única**: Inter (Google Fonts)
- Pesos usados: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
- `font-size` base: `14px` en `html`

### Paleta de Colores

| Token           | Hex       | Uso                                     |
|-----------------|-----------|------------------------------------------|
| `--blue-900`    | `#0A1F44` | Top bar, fondos oscuros                  |
| `--blue-800`    | `#0F2A5E` | Hover en top bar                         |
| `--blue-700`    | `#153A7A` | Textos de énfasis                        |
| `--blue-600`    | `#1A56A0` | Sidebar activo, títulos, brand primario  |
| `--blue-500`    | `#2264B5` | Links, acciones secundarias              |
| `--blue-400`    | `#3B82F6` | Badges, botones, acentos                 |
| `--blue-100`    | `#DBEAFE` | Fondos claros de iconos azules           |
| `--blue-50`     | `#EFF6FF` | Hover de sidebar, fondos sutiles         |
| `--green-500`   | `#22C55E` | Indicadores positivos, en objetivo       |
| `--green-100`   | `#DCFCE7` | Fondo de iconos verdes                   |
| `--yellow-500`  | `#EAB308` | Indicadores de riesgo medio              |
| `--yellow-100`  | `#FEF9C3` | Fondo de iconos amarillos                |
| `--orange-500`  | `#F97316` | Nivel "Alto" en alertas                  |
| `--orange-100`  | `#FFEDD5` | Fondo de badges "Alto"                   |
| `--red-500`     | `#EF4444` | Indicadores negativos, críticos          |
| `--red-100`     | `#FEE2E2` | Fondo de iconos/badges rojos             |
| `--gray-50`     | `#F8FAFC` | Hover sutil                              |
| `--gray-100`    | `#F1F5F9` | Background del body (pantallas internas) |
| `--gray-200`    | `#E2E8F0` | Bordes, separadores                      |
| `--gray-300`    | `#CBD5E1` | Bordes secundarios                       |
| `--gray-400`    | `#94A3B8` | Textos secundarios, placeholders         |
| `--gray-500`    | `#64748B` | Textos de soporte                        |
| `--gray-600`    | `#475569` | Textos de navegación                     |
| `--gray-700`    | `#334155` | Textos de contenido                      |
| `--gray-800`    | `#1E293B` | Textos primarios                         |
| `--gray-900`    | `#0F172A` | Títulos, valores KPI                     |
| `--white`       | `#FFFFFF` | Fondos de cards, sidebar                 |

### Layout

```css
--sidebar-w: 200px;
--topbar-h: 44px;
--radius: 12px;
--shadow-card: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
--shadow-card-hover: 0 4px 12px rgba(0,0,0,.08);
--transition: .25s cubic-bezier(.4,0,.2,1);
```

---

## 3. Layout de Pantallas Internas

Todas las pantallas internas (post-login) comparten esta estructura de layout:

```
┌─────────── TOP BAR (fixed, z:100) ──────────────────┐
│ [badge] NOMBRE DE PANTALLA (uppercase)              │
├──────┬──────────────────────────────────────────────-┤
│      │                                               │
│ S    │  MAIN CONTENT                                 │
│ I    │  ┌─────────────────────────────────────────┐  │
│ D    │  │ Header: Título + controles              │  │
│ E    │  ├─────────────────────────────────────────┤  │
│ B    │  │ Contenido de la pantalla                │  │
│ A    │  │ (cards, tablas, formularios, etc.)      │  │
│ R    │  └─────────────────────────────────────────┘  │
│      │                                               │
├──────┤                                               │
│ User │                                               │
└──────┴───────────────────────────────────────────────┘
```

### HTML base para nueva pantalla interna

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aceros Arequipa - [Descripción de la pantalla]">
    <title>Aceros Arequipa | [Nombre de Pantalla]</title>
    <link rel="icon" type="image/jpeg" href="img/logo-aceros-arequipa.jpg">
    <link rel="stylesheet" href="css/[nombre-pantalla].css">
</head>
<body>
    <!-- TOP BAR -->
    <header class="topbar" id="topbar">
        <span class="topbar__badge">[N]</span>
        <span class="topbar__title">[NOMBRE DE PANTALLA]</span>
    </header>

    <!-- SIDEBAR (idéntico en todas las pantallas) -->
    <aside class="sidebar" id="sidebar">
        <!-- Copiar sidebar completo del dashboard.html -->
        <!-- Cambiar la clase .active al nav-item correspondiente -->
    </aside>

    <!-- MAIN CONTENT -->
    <main class="main" id="mainContent">
        <div class="main__header">
            <div class="main__header-left">
                <h1>[Título Principal]</h1>
                <p>[Subtítulo descriptivo]</p>
            </div>
            <div class="main__header-right">
                <!-- Controles: fecha, filtros, botones -->
            </div>
        </div>

        <!-- Contenido específico de la pantalla -->

    </main>

    <script src="js/[nombre-pantalla].js"></script>
</body>
</html>
```

---

## 4. Convenciones de Nombrado CSS

### Metodología: BEM adaptado con doble guion bajo

```
.bloque__elemento
.bloque__elemento--modificador
```

### Ejemplos establecidos

| Patrón                    | Ejemplo                          |
|---------------------------|----------------------------------|
| Contenedor principal      | `.topbar`, `.sidebar`, `.main`   |
| Hijo de contenedor        | `.topbar__badge`, `.topbar__title` |
| Card genérica             | `.card`, `.card__title`          |
| KPI card                  | `.kpi-card`, `.kpi-card__value`  |
| Modificadores de color    | `.kpi-card__icon--blue`, `--red`, `--green`, `--yellow` |
| Badges de estado          | `.badge--critico`, `.badge--alto` |
| Trends                    | `.kpi-card__trend--up-good`, `--up-bad`, `--down-good` |
| Nav items                 | `.sidebar__nav-item`, `.sidebar__nav-item.active` |

### Reglas

- Prefijo de sección para clases únicas: `login-`, `donut-`, `map-`, `ia-`, `meta-`, `ranking-`, `alerta-`
- IDs en **camelCase**: `loginForm`, `btnLogin`, `cardEstado`, `navProduccion`
- Clases CSS en **kebab-case con BEM**: `kpi-card__trend--up-good`
- Data attributes para JS: `data-counter`, `data-width`, `data-target`

---

## 5. Iconografía

### Regla principal: SVG inline (Feather Icons style)

**NO usar** librerías externas de íconos (Font Awesome, Material Icons, etc.)

Todos los íconos se implementan como SVG inline con estos atributos base:

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <!-- paths del ícono -->
</svg>
```

### Tamaños estándar

| Contexto              | Tamaño CSS          |
|-----------------------|---------------------|
| Sidebar nav           | `width: 18px; height: 18px` |
| KPI card icon         | `width: 15px; height: 15px` (dentro de contenedor 28x28) |
| Header buttons        | `width: 16px; height: 16px` |
| Info icon en títulos  | `width: 18px; height: 18px` |
| Trend arrows          | `width: 12px; height: 12px` |

### Íconos del sidebar (referencia para mantener consistencia)

| Nav Item            | Ícono                       |
|---------------------|-----------------------------|
| Inicio              | Casa (home)                 |
| Producción          | Fábrica (chimeneas)         |
| Ambiental           | Planta/hoja (environment)   |
| Seguridad Laboral   | Escudo (shield)             |
| Alertas             | Campana (bell)              |
| Reportes            | Documento (file-text)       |
| Configuración       | Engranaje (settings)        |

---

## 6. Componentes Reutilizables

### Cards

```html
<div class="card" id="cardNombre">
    <div class="card__title">
        Título de la sección
        <svg class="card__title-icon"><!-- info icon --></svg>
    </div>
    <!-- Contenido -->
</div>
```

### KPI Cards

```html
<div class="kpi-card" id="kpiNombre">
    <div class="kpi-card__header">
        <div class="kpi-card__icon kpi-card__icon--[color]">
            <svg><!-- ícono --></svg>
        </div>
        <span class="kpi-card__label">Etiqueta</span>
    </div>
    <div class="kpi-card__value" data-counter="[número]">0</div>
    <div class="kpi-card__unit">unidad</div>
    <div class="kpi-card__trend kpi-card__trend--[up|down]-[good|bad]">
        <svg><!-- flecha --></svg>
        ↑ X.X% vs. ayer
    </div>
</div>
```

### Progress Bars (Metas)

```html
<div class="meta-item">
    <span class="meta-item__label">Nombre de la meta</span>
    <span class="meta-item__change meta-item__change--[green|red]">+/-XX%</span>
    <div class="meta-item__bar-wrap">
        <div class="meta-item__bar">
            <div class="meta-item__bar-fill" data-width="[0-100]" style="width:0%;"></div>
        </div>
        <span class="meta-item__bar-value">XX%</span>
    </div>
</div>
```

### Badges de Estado

```html
<span class="ranking-item__badge badge--critico">Crítico</span>
<span class="ranking-item__badge badge--alto">Alto</span>
```

### Links de acción

```html
<a href="#" class="card__link" id="linkNombre">
    Texto del enlace
    <svg><!-- flecha derecha --></svg>
</a>
```

---

## 7. Animaciones y Microinteracciones

### Animación de entrada (fadeIn)

```css
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
}
```

- Aplicar a `.card` y `.kpi-card` con `animation-delay` escalonado (0.05s incrementos)
- Cards aparecen secuencialmente de izquierda a derecha, arriba a abajo

### Hover en cards

```css
.card:hover, .kpi-card:hover {
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-2px);
}
```

### Transición global

- Usar `var(--transition)` = `.25s cubic-bezier(.4,0,.2,1)` para todas las transiciones
- Aplicar a hover de nav items, botones, cards, inputs

### Contadores animados (JS)

- Valores numéricos grandes usar `data-counter="[valor]"` y animar con easeOutCubic
- Duración: 1200ms
- Formateo con locale `es-PE` para separadores de miles

### Barras de progreso

- Iniciar en `width: 0%` y animar con `data-width` via JS
- Delay de 300ms para esperar que la card aparezca

---

## 8. Responsive Design

### Breakpoints

| Breakpoint  | Cambios                                              |
|-------------|------------------------------------------------------|
| `≤ 1280px`  | KPI grid pasa de 6 a 3 columnas                      |
| `≤ 1024px`  | Dashboard grid pasa de 3 a 2 columnas                |
| `≤ 768px`   | Sidebar se oculta (off-canvas), main ocupa 100%      |
|             | KPI grid pasa a 2 columnas, dashboard grid a 1       |
| `≤ 480px`   | KPI grid a 1 columna, padding reducido               |

### Reglas responsive

- Sidebar siempre `position: fixed` en desktop
- En mobile, sidebar usa `transform: translateX(-100%)` y se muestra con clase `.open`
- Main content: `margin-left: var(--sidebar-w)` en desktop, `margin-left: 0` en mobile

---

## 9. Accesibilidad y SEO

### HTML Semántico

- `<header>` para topbar
- `<aside>` para sidebar
- `<main>` para contenido principal
- `<nav>` para navegación del sidebar
- `<section>` para grupos de contenido
- `<footer>` para pies de sección

### Atributos obligatorios

- `aria-label` en botones sin texto visible
- `alt` en todas las imágenes
- `id` único y descriptivo en cada elemento interactivo (para testing)
- `lang="es"` en `<html>`
- `<meta name="description">` con descripción de la pantalla
- `<title>` con formato: `Aceros Arequipa | [Nombre Pantalla]`

---

## 10. JavaScript – Patrones

### Estructura base de un JS de pantalla

```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ---- DOM Elements ----
    // Cachear elementos con getElementById

    // ---- Sidebar active state ----
    // Manejar clicks en navegación

    // ---- Animations ----
    // Contadores, barras, charts

    // ---- Event Listeners ----
    // Clicks, hovers, formularios

    // ---- Helper Functions ----
    // Funciones reutilizables
});
```

### Reglas JS

- Todo dentro de `DOMContentLoaded`
- No usar frameworks (Vanilla JS puro)
- Cachear selectores DOM al inicio
- Funciones helper al final
- Animaciones con `requestAnimationFrame`
- SVG charts generados dinámicamente cuando sea posible

---

## 11. Checklist para Nueva Pantalla

Antes de dar por terminada una nueva pantalla, verificar:

- [ ] Archivo HTML en raíz del proyecto
- [ ] CSS dedicado en `css/`
- [ ] JS dedicado en `js/`
- [ ] Topbar con badge numérico y nombre en uppercase
- [ ] Sidebar idéntico al dashboard (con `.active` correcto)
- [ ] Usuario "José Martínez / Gerente General" en sidebar
- [ ] Header con título, subtítulo, fecha, filtros
- [ ] Todos los íconos son SVG inline (no Font Awesome)
- [ ] Design tokens reutilizados (no colores ad-hoc)
- [ ] Cards con clase `.card` y sombra estándar
- [ ] Animaciones fadeIn con delay escalonado
- [ ] Hover effects en cards y botones
- [ ] Responsive en 4 breakpoints
- [ ] IDs en camelCase, clases en kebab-BEM
- [ ] Meta description y title con formato correcto
- [ ] `aria-label` en botones icon-only
- [ ] Datos y textos fieles al mockup de referencia
