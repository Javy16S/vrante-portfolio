# Design System: Vrante — Chameleon Editorial Mosaic

<!-- impeccable:design-schema 2 -->

## Reglas Imprescindibles (NO NEGOCIABLES)

- **Tipografía Display oficial de Vrante (IMPRESCINDIBLE):** `Bricolage Grotesque` (`opsz 12..96`, pesos `500 / 700 / 800`, `tracking: -0.03em`, `leading: 0.98`). Es la firma visual innegociable de la marca **Vrante**.
- **Header invisible que se funde con el lienzo:** `fixed top-0 inset-x-0 bg-transparent border-transparent py-5` en reposo; solo aparece el cristal translúcido suave (`.is-scrolled`) al bajar el scroll. Máximo 3 enlaces (`Trabajo`, `Servicios`, `Contacto`) + 1 acción discreta (`Hablemos ↗`). Cero barras de botones o docks de colores en la cabecera.
- **Cero estética "demo IA":** Sin barras de navegador falsas con 3 puntos, sin lluvia de badges/pills dentro de las fotos, sin tarjetas genéricas con iconos en servicios. Los proyectos se muestran limpios y grandes; los servicios van en tabla tipográfica editorial separada por líneas finas.
- **Efecto Camaleónico Radial:** Al seleccionar un proyecto del mosaico asimétrico, toda la web muta suavemente mediante `document.startViewTransition()` (clip-path circular desde las coordenadas del clic) respetando `prefers-reduced-motion`.

---

## 4 Universos Visuales (`html[data-theme]`)

| Token | `studio` (Vrante Base) | `raul` (Obsidian Cobalt) | `brasa` (Fuego Editorial) | `club` (Día Mediterráneo) |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F4F2EC` | `#0A0A0B` | `#090807` | `#EEF4FA` |
| `--bg-surface` | `#FFFFFF` | `#121216` | `#15120F` | `#FFFFFF` |
| `--text-primary` | `#111113` | `#F5F5F2` | `#FAF8F5` | `#0F172A` |
| `--text-muted` | `#5A5750` | `#9898A6` | `#A99E91` | `#475A74` |
| `--accent` | `#C85A32` | `#2563EB` | `#FF5A1F` | `#1E6FA7` |
| `--accent-secondary` | `#1E5A46` | `#60A5FA` | `#E5A93C` | `#B85D38` |
| `--font-display-active` | `Bricolage Grotesque` | `Barlow Condensed` | `Cinzel` | `Cinzel` |

---

## Tipografía y Superficies de Navegador

- **Vrante Display (imprescindible):** `Bricolage Grotesque` (500/700/800)
- **Cuerpo / UI:** `Hanken Grotesk` (400/500/600/700)
- **Display por universo de proyecto:** `Barlow Condensed` (`raul`) y `Cinzel` (`brasa`, `club`)
- **Datos tabulares / numeración:** `JetBrains Mono` (`tabular-nums`)
- **Superficies del navegador:** `::selection`, `caret-color`, `:focus-visible` y scrollbars sincronizados con el tema activo.
