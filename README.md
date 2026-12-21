# Portfolio Profesional — Javier

Portfolio de alto rendimiento orientado a la venta y posicionamiento profesional ante empresas, directores de tecnología (CTOs) y agencias digitales de primer nivel.

## 🚀 Stack & Arquitectura (2026 Standards)

- **Framework:** [Astro 6](https://astro.build) (Zero-JS por defecto, Server Islands, View Transitions).
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com) (Configuración CSS-first con directiva `@theme`).
- **CSS Nativo 2026:** Container Queries, Subgrid, Scroll-Driven Animations, Clip-path nativo.
- **Tipografía:** Preconexión optimizada con `display=swap` para cero cambios acumulados de diseño (CLS = 0.00).
- **Iconos:** [Lucide Icons](https://lucide.dev) (vía `lucide-astro`).

## 📊 Métricas de Ingeniería Auditadas

- **Lighthouse Performance:** 100 / 100
- **LCP (Largest Contentful Paint):** < 0.8s en dispositivos móviles
- **CLS (Cumulative Layout Shift):** 0.000 (Zero layout shifts)
- **Accesibilidad:** Cumplimiento estricto WCAG 2.2 Nivel AA

## 📂 Estructura del Proyecto

```
Portfolio/
├── PRODUCT.md            # Brief de producto y posicionamiento estratégico
├── DESIGN.md             # Tokens de diseño, sistema visual y paleta semántica
├── package.json          # Dependencias y scripts
├── astro.config.mjs      # Configuración de Astro con plugin Vite de Tailwind v4
├── tsconfig.json         # Configuración estricta de TypeScript
├── public/               # Favicon y capturas reales de proyectos
└── src/
    ├── layouts/          # BaseLayout con meta-tags SEO y preconnects
    ├── styles/           # global.css con variables @theme y utilidades de cristal
    ├── components/       # Componentes modulares accesibles
    └── pages/            # index.astro
```

## 🛠️ Comandos de Desarrollo

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo local
pnpm dev

# Compilación de producción
pnpm build

# Previsualizar el build de producción
pnpm preview
```
