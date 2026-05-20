# Optica Vision Mas - Landing Page

Landing page de alta conversión para Optica Vision Mas, desarrollada con Astro 4+ y Tailwind CSS.

## Stack Tecnológico

- **Framework:** Astro 6+ con TypeScript (modo strict)
- **Estilos:** Tailwind CSS con configuración personalizada
- **Iconografía:** SVG inline (Lucide Icons via CDN)
- **Fuentes:** Google Fonts (Playfair Display + Inter)
- **Componentes interactivos:** React para Accordion FAQ (con `client:visible`)

## Estructura del Proyecto

```
/src
  /components
    /sections     → Hero, Features, About, Services, Gallery, Reviews, FAQ, Contact, CTASection
    /ui           → Button, Card, Container, WhatsAppButton
    /layout       → Navbar, Footer, FloatingWhatsApp, BackToTop
    /interactive  → FAQAccordion (React)
  /content
    /reviews      → reviews.json
    /faq          → faq.json
    /services     → services.json
  /data
    siteConfig.ts → Configuración centralizada del sitio
  /layouts
    Layout.astro  → Layout principal con SEO y JSON-LD
  /styles
    globals.css    → Estilos globales y utilidades Tailwind
  /pages
    index.astro   → Página principal
```

## Instalación

```bash
npm install
npm run dev      # Desarrollo en http://localhost:4321
npm run build    # Build de producción
npm run preview  # Preview del build
```

## Configuración Required

### 1. Datos de Contacto (`src/data/siteConfig.ts`)

```typescript
export const siteConfig = {
  name: 'Optica Vision Mas',
  whatsapp: '549XXXXXXXXXX',  // Tu número de WhatsApp
  email: 'info@opticavisionmas.com',
  phone: '+54 9261 XXX XXX',
  address: {
    street: 'Buenos Aires 62',
    city: 'Ciudad',
    province: 'Mendoza',
    // ...
  },
  // ...
};
```

### 2. Placeholders de Imágenes

Buscar y reemplazar `<!-- PLACEHOLDER: -->` en los siguientes archivos:

- `src/components/sections/Hero.astro` - Imagen hero
- `src/components/sections/About.astro` - Imagen del local/equipo
- `src/components/sections/Gallery.astro` - 8 imágenes de la galería
- `src/components/sections/Contact.astro` - iframe de Google Maps

### 3. Contenido Editable

- **Reseñas:** `src/content/reviews/reviews.json`
- **FAQ:** `src/content/faq/faq.json`
- **Servicios:** `src/content/services/services.json`

### 4. Analytics

Descomentar los scripts en `src/layouts/Layout.astro`:

- Google Analytics 4 (`G-XXXXXXXXXX`)
- Meta Pixel (`XXXXXXXXXX`)
- Google Tag Manager (`GTM-XXXXXXX`)

## Deploy

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages

Usar GitHub Actions con el workflow de Astro:

```yaml
- name: Deploy to GitHub Pages
  uses: actions/deploy-pages@v4
```

## Performance

- Lighthouse objetivo: Performance ≥90 / Accessibility ≥95 / Best Practices ≥95 / SEO 100
- Imágenes optimizadas con WebP/AVIF (cuando se usen imágenes reales)
- JavaScript solo donde es necesario (Islands Architecture)
- Tipografías con `font-display: swap`

## SEO

- JSON-LD `LocalBusiness` incluido
- Meta tags Open Graph y Twitter Cards
- Sitemap.xml automático
- Robots.txt

## Accesibilidad

- HTML semántico
- Contraste WCAG 2.1 AA
- Focus visible
- Alt text descriptivo
- Touch targets ≥44px

## Licencia

Copyright © 2024 Optica Vision Mas. Todos los derechos reservados.