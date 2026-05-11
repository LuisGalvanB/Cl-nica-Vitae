# Clínica Vitae — Sitio Web Oficial

> **Excelencia médica desde 1998** · Bogotá, Colombia

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-18%2B-brightgreen)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org)

---

## Descripción

Sitio web institucional de **Clínica Vitae**, desarrollado con una arquitectura moderna que incluye una landing page HTML/CSS/JS estática de alto rendimiento y componentes React/TypeScript reutilizables para integración con frameworks como Next.js o Vite.

---

## Estructura del Proyecto

```
clinica-vitae/
├── index.html                  # Landing page principal (standalone)
├── styles.css                  # Estilos globales
├── main.js                     # Lógica JavaScript
├── data.json                   # Datos del contenido
├── .env.example                # Variables de entorno (plantilla)
│
├── src/
│   ├── App.tsx                 # Componente raíz React
│   ├── types.ts                # Tipos TypeScript compartidos
│   └── config.ts               # Configuración centralizada
│
├── components/
│   ├── AppointmentForm.tsx     # Formulario de citas con validación
│   ├── HeroSection.tsx         # Sección hero
│   ├── SpecialtiesSection.tsx  # Especialidades médicas
│   ├── DoctorsSection.tsx      # Equipo médico
│   ├── Navbar.tsx              # Barra de navegación
│   └── Footer.tsx              # Pie de página
│
├── public/
│   ├── robots.txt              # Directivas para rastreadores
│   └── sitemap.xml             # Mapa del sitio (SEO)
│
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración TypeScript
├── vite.config.ts              # Configuración Vite
├── docker-compose.yml          # Orquestación de contenedores
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD con GitHub Actions
└── README.md                   # Esta documentación
```

---

## Tecnologías

| Capa         | Tecnología                          |
|:-------------|:------------------------------------|
| Frontend     | HTML5, CSS3, JavaScript ES2022      |
| Framework    | React 18 + TypeScript 5             |
| Build Tool   | Vite 5                              |
| Estilos      | CSS Variables + Custom Properties   |
| Tipografía   | Cormorant Garamond + DM Sans        |
| CI/CD        | GitHub Actions                      |
| Contenedores | Docker + Docker Compose             |
| Servidor     | Nginx (producción)                  |

---

## Inicio Rápido

### Opción 1: HTML Standalone (sin dependencias)

Simplemente abre `index.html` en tu navegador:

```bash
# Con Live Server (VS Code) o cualquier servidor estático
npx serve .
```

### Opción 2: Proyecto React + Vite

```bash
# 1. Clonar el repositorio
git clone https://github.com/clinicavitae/website.git
cd website

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus valores

# 4. Iniciar servidor de desarrollo
npm run dev
```

### Opción 3: Docker

```bash
# Desarrollo
docker-compose up --build

# Producción
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

---

## Scripts Disponibles

```bash
npm run dev        # Servidor de desarrollo (http://localhost:5173)
npm run build      # Build de producción → dist/
npm run preview    # Vista previa del build
npm run lint       # ESLint
npm run type-check # TypeScript type checking
npm run test       # Vitest unit tests
```

---

## Variables de Entorno

Copia `.env.example` a `.env` y configura:

| Variable                   | Descripción                     | Requerida |
|:---------------------------|:--------------------------------|:---------:|
| `VITE_APP_URL`             | URL del sitio                   | ✅         |
| `VITE_API_URL`             | URL del API backend             | ✅         |
| `VITE_GOOGLE_MAPS_API_KEY` | Clave de Google Maps            | ✅         |
| `VITE_GA_MEASUREMENT_ID`   | ID de Google Analytics 4        | ⬜         |
| `DB_PASSWORD`              | Contraseña base de datos        | ✅         |
| `EMAIL_FROM`               | Remitente de correos            | ✅         |

Ver `.env.example` para la lista completa.

---

## SEO

- ✅ Meta tags Open Graph y Twitter Card
- ✅ `robots.txt` configurado
- ✅ `sitemap.xml` con prioridades
- ✅ Datos estructurados Schema.org (Organization, MedicalClinic)
- ✅ Carga diferida de imágenes
- ✅ Core Web Vitals optimizados

---

## Accesibilidad

- ✅ WCAG 2.1 nivel AA
- ✅ Roles ARIA semánticos
- ✅ Navegación por teclado
- ✅ Contraste de colores ≥ 4.5:1
- ✅ Textos alternativos en imágenes

---

## Despliegue

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Netlify

```bash
npm run build
# Arrastra la carpeta dist/ a Netlify, o conecta el repo
```

### Servidor propio (Nginx)

El archivo `nginx.conf` incluido configura:
- Compresión Gzip
- Cache de assets estáticos
- Redirección HTTP → HTTPS
- Headers de seguridad

---

## Licencia

MIT © 2024 Clínica Vitae. Ver [LICENSE](LICENSE) para más detalles.

---

## Contacto

**Clínica Vitae** · , Bogotá, Colombia  
📞 +57 314 321 5099 · ✉️ luis-enrique1987@hotmail.com  
🌐 [clinicavitae.com](https://clinicavitae.com)

##  Descripción del proyecto

**Clínica Vitae** es un sitio web institucional diseñado para presentar los servicios médicos de una clínica ubicada en Bogotá, Colombia. El proyecto cuenta con una landing page moderna, visualmente atractiva y responsive, orientada a brindar información clara sobre especialidades, equipo médico, tecnología, testimonios, canales de contacto y agendamiento de citas.

El sitio fue desarrollado con una base estática en **HTML5, CSS3 y JavaScript**, permitiendo su ejecución directa en navegador o mediante un servidor web sencillo. Además, el proyecto incluye una estructura preparada con **React y TypeScript**, lo que permite escalar la solución hacia una aplicación web más robusta en el futuro.

##  Características principales

- Página principal tipo landing page.
- Diseño responsive adaptable a diferentes dispositivos.
- Secciones de especialidades médicas, equipo, tecnología, testimonios y contacto.
- Formulario para solicitud de citas médicas.
- Metadatos SEO, Open Graph y Twitter Card.
- Archivo `robots.txt` y `sitemap.xml` para indexación.
- Configuración para despliegue con Docker, Nginx y GitHub Actions.
- Proyecto preparado para integración con React, TypeScript y Vite.

##  Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- React
- TypeScript
- Vite
- Docker
- Nginx
- GitHub Actions

##  Objetivo

El objetivo del proyecto es simular el desarrollo de un sitio web profesional para una institución médica, aplicando buenas prácticas de diseño web, estructura de archivos, experiencia de usuario, posicionamiento SEO y preparación para despliegue en ambientes productivos.