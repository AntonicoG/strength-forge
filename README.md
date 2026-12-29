![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![TypeScript](https://shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=TypeScript&logoColor=FFF) ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) ![Trello](https://img.shields.io/badge/Trello-0052CC?style=for-the-badge&logo=trello&logoColor=white)

# 🏋️‍♂️ Strength Forge: Gym Tracker

> Aplicación web fullstack de planificación de rutinas, seguimiento de cargas y gamificación deportiva con sistema de XP, niveles, divisiones y tablas de clasificación.

Aplicación web desarrollada con **React**, **TypeScript** y **Tailwind CSS** en el frontend, conectada a una **API REST en Node.js y Express** con arquitectura por capas en el backend. **StrengthForge** transforma el registro diario de entrenamientos en una experiencia motivadora estilo RPG, premiando la constancia y la superación de marcas personales (*PR*).

| Recurso | URL |
| :--- | :--- |
| Frontend | *[Pendiente de despliegue en Vercel]* |
| Backend / API | *[Pendiente de despliegue]* |
| Repositorio | [GitHub](https://github.com/AntonicoG/strength-forge) |
| Tablero Kanban | [Trello — StrengthForge](https://trello.com/b/kamW3FWA/strengthforge) |

---

## Características

* **Interfaz Command Center *Full-Width*:** Sidebar lateral fija en PC, barra inferior de navegación en móvil, diseño responsive y paleta *Forge Ember*.
* **Modo Claro / Oscuro y Bilingüe (`ES | EN`):** Selector de tema e internacionalización (`i18n.ts`) persistidos en `localStorage`.
* **Planificador semanal de rutinas:** Organización de entrenamientos por día con formulario controlado para añadir o eliminar ejercicios, series, repeticiones y peso (kg).
* **Motor de gamificación (XP y Niveles):** Ganancia de experiencia (+150 XP por sesión), subida de nivel y control de racha diaria.
* **Divisiones por ejercicio e insignias:** Rangos específicos (`Bronze` a `Diamond`) con barra de progreso hacia el siguiente nivel y logros desbloqueables.
* **Tablas de clasificación (Leaderboards):** Rankings comparativos filtrables por volumen mensual, racha activa o mejor marca en Press de Banca.
* **Arquitectura por capas y documentación:** Separación clara de responsabilidades en frontend y backend, con documentación completa en `docs/`.

---

## Tecnologías

| Frontend | Uso |
| :--- | :--- |
| React + Vite | Interfaz de usuario basada en componentes reutilizables |
| TypeScript | Tipado estricto de props, estado y respuestas de la API |
| Tailwind CSS v4 | Estilos responsive, layout *full-width* y tema claro/oscuro |
| React Router | Navegación entre páginas y gestión de ruta 404 |

| Backend | Uso |
| :--- | :--- |
| Node.js & Express | Servidor HTTP, enrutamiento REST y middlewares |
| Base de datos *(en definición)* | Persistencia según modelo E-R (notación Chen) |

| Auxiliares | Uso |
| :--- | :--- |
| Trello (Kanban) | Gestión ágil de tareas, checklists y seguimiento del proyecto |
| Vercel | Despliegue continuo del frontend |
| Git & GitHub | Control de versiones |

---

## Estructura del proyecto

```text
strength-forge/
├── index.html                  # Punto de entrada HTML
├── package.json                # Dependencias y scripts del frontend
├── README.md                   # Documentación principal del proyecto
├── docs/                       # Documentación técnica y de gestión
│   ├── agile.md                # Investigación sobre Agile, Scrum y Kanban
│   ├── architecture-guide.md   # Función detallada de cada archivo del frontend
│   ├── CHANGELOG.md            # Historial de cambios por actualización
│   ├── components.md           # Documentación de componentes reutilizables
│   ├── design.md               # Arquitectura, API REST y modelo E-R (Chen)
│   ├── hooks.md                # Documentación de hooks nativos y useGym
│   ├── idea.md                 # Definición del proyecto, problema y funcionalidades
│   ├── project-management.md   # Organización Kanban y flujo Git
│   └── trello-board.md         # Estado sincronizado del tablero de Trello
├── src/                        # Frontend (React + TypeScript + Tailwind)
│   ├── components/
│   │   ├── layout/AppLayout.tsx
│   │   └── ui/ (ForgeLogo.tsx, RankBadge.tsx)
│   ├── context/GymContext.tsx
│   ├── pages/ (Dashboard, Planner, Gamification, Leaderboard, NotFound)
│   ├── types/gym.ts
│   └── utils/ (i18n.ts, mockData.ts)
└── server/                     # Backend Node.js + Express (arquitectura por capas)
    ├── package.json
    └── src/
        ├── config/
        ├── routes/
        ├── controllers/
        └── services/
```

---

## Cómo ejecutarlo en local

### Requisitos previos
* [Node.js](https://nodejs.org/) (v18 o superior)
* npm (incluido con Node.js)
* Git

### Pasos de instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/AntonicoG/strength-forge.git
   cd strength-forge
   ```

2. **Arrancar el frontend (React + Vite):**
   ```bash
   npm install
   npm run dev
   ```
   Abre la URL que indique la terminal (normalmente `http://localhost:5173`).

3. **Backend (en desarrollo):**
   ```bash
   cd server
   npm install
   ```
