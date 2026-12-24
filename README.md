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

* **Planificador semanal de rutinas:** Organización de entrenamientos por día de la semana (ej. *Martes: Pecho y Tríceps*) con asignación de ejercicios, series y repeticiones.
* **Registro de marcas y cargas:** Seguimiento real del peso levantado en cada sesión (ej. *Press de Banca: 4x8 @ 80 kg*) para visualizar la sobrecarga progresiva.
* **Motor de gamificación (XP y Niveles):** Ganancia de experiencia al completar entrenamientos, mantener rachas de días consecutivos y batir récords personales (*PR*).
* **Divisiones por ejercicio e insignias:** Rangos específicos según la marca en cada movimiento (de *Bronce* a *Diamante*) y logros desbloqueables por hitos (ej. *"Primer mes sin fallar"*, *"Club de los 100kg"*).
* **Tablas de clasificación (Leaderboards):** Rankings comparativos filtrables por ejercicio específico, volumen total mensual o racha de constancia.
* **Capa de red tipada en el frontend:** Cliente HTTP en TypeScript alineado con los DTOs del backend y gestión de estados de red (`loading`, `data`, `error`).
* **Arquitectura por capas y documentación:** Separación clara de responsabilidades en el servidor (`routes`, `controllers`, `services`, `config`) y documentación completa del proceso en `docs/`.

---

## Tecnologías

| Frontend | Uso |
| :--- | :--- |
| React + Vite | Interfaz de usuario basada en componentes reutilizables |
| TypeScript | Tipado estricto de props, estado y respuestas de la API |
| Tailwind CSS | Estilos responsive, layout y diseño moderno |
| React Router | Navegación entre páginas y gestión de ruta 404 |

| Backend | Uso |
| :--- | :--- |
| Node.js & Express | Servidor HTTP, enrutamiento REST y middlewares |
| Base de datos *(en definición)* | Persistencia de usuarios, rutinas, marcas, insignias y rachas |

| Auxiliares | Uso |
| :--- | :--- |
| Trello (Kanban) | Gestión ágil de tareas, checklists y seguimiento del proyecto |
| Vercel | Despliegue continuo del frontend (y backend si aplica) |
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
│   ├── idea.md                 # Definición del proyecto, problema y funcionalidades
│   └── trello-board.md         # Plantilla de respaldo del tablero Kanban
├── src/                        # Frontend (React + TypeScript + Tailwind)
│   ├── api/                    # Cliente HTTP tipado (client.ts)
│   ├── components/             # Componentes reutilizables
│   ├── context/                # Estado global (Context API)
│   ├── hooks/                  # Custom hooks
│   ├── pages/                  # Vistas y páginas de la aplicación
│   ├── types/                  # Interfaces y tipos TypeScript
│   └── utils/                  # Funciones auxiliares
└── server/                     # Backend Node.js + Express (arquitectura por capas)
    ├── package.json            # Dependencias y scripts del servidor
    └── src/
        ├── index.js            # Punto de entrada de Express
        ├── config/             # Variables de entorno y configuración de BD
        ├── routes/             # Definición de endpoints REST
        ├── controllers/        # Capa HTTP (req/res)
        └── services/           # Lógica de negocio (XP, rangos, rankings)

## Cómo ejecutarlo en local

### Requisitos previos
* [Node.js](https://nodejs.org/) (v18 o superior)
* npm (incluido con Node.js)
* Git

### Pasos de instalación

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/AntonicoG/strength-forge.git](https://github.com/AntonicoG/strength-forge.git)
   cd strength-forge
   ```

2. **Configurar y arrancar el backend (Express):**
   Abre una terminal y entra en la carpeta `server/`:
   ```bash
   cd server
   npm install
   ```
   Crea un archivo `.env` en `server/.env` (si no existe) con tus variables de entorno:
   ```env
   PORT=3000
   NODE_ENV=development
   ```
   Arranca el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   El backend quedará escuchando en `http://localhost:3000`.

3. **Configurar y arrancar el frontend (React + Vite):**
   Abre una **segunda terminal** en la raíz del proyecto (`strength-forge/`):
   ```bash
   npm install
   ```
   Crea un archivo `.env` en la raíz con la URL de la API:
   ```env
   VITE_API_URL=http://localhost:3000/api/v1
   ```
   Arranca la aplicación:
   ```bash
   npm run dev
   ```
   Abre la URL que te indique la terminal (normalmente `http://localhost:5173`).
