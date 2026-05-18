# Sprint Board – Versión mini del PMS Tech Mahindra

Implementación individual de una funcionalidad clave del proyecto PMS Tech Mahindra: el sprint board tipo Kanban. Esta versión es standalone (solo frontend), guarda las tarjetas en `localStorage` y se despliega como sitio estático en Vercel.

## Stack

- React 18
- Vite (bundler)
- HTML5 drag and drop nativo (sin librerías externas tipo react-dnd)
- localStorage para persistencia
- CSS plano (sin frameworks)

## Funcionalidades

- Crear, editar y eliminar tarjetas
- Drag and drop entre 4 columnas (Backlog, To Do, In Progress, Done)
- Story points y prioridad (alta, media, baja) por tarjeta
- Resumen automático del sprint (cards totales y SP en sprint)
- Persistencia local automática
- Botón para restaurar datos de ejemplo

## Correr en desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` con los archivos estáticos listos para subir a cualquier hosting.

## Deploy a Vercel (desde GitHub)

1. Subir el proyecto a un repositorio nuevo en GitHub.
2. Ir a https://vercel.com y darle login con GitHub.
3. Click en "Add New > Project" y seleccionar el repo recién creado.
4. Vercel detecta automáticamente que es un proyecto Vite. No se necesita configurar nada.
5. Click en "Deploy". En menos de un minuto da una URL pública (algo como `sprint-board-mini-xxxx.vercel.app`).

## Deploy a Vercel (CLI, alternativa)

```bash
npm install -g vercel
vercel login
vercel
```

Responde las preguntas con los defaults y al final da la URL.

## Estructura del proyecto

```
sprint-board-mini/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx         # punto de entrada de React
    ├── App.jsx          # componente principal con el estado global
    ├── App.css          # estilos
    ├── Board.jsx        # layout de las columnas
    ├── Column.jsx       # columna individual con drop zone
    ├── Card.jsx         # tarjeta draggable
    ├── NewCardForm.jsx  # form para crear tarjetas
    └── initialData.js   # datos de ejemplo
```

## Limitaciones conocidas

- Los datos son por navegador (no hay backend ni sincronización entre dispositivos). Esto es a propósito para que la versión mini se pueda desplegar como sitio estático.
- No hay autenticación: cualquiera con la URL ve y edita su propio board.
- No hay edición de tarjetas existentes (solo crear y borrar). Quedó fuera del alcance por tiempo.

## Relación con el proyecto del equipo

El proyecto completo del equipo incluye además autenticación con roles, base de datos en Supabase, WebSockets para notificaciones en tiempo real y un agente de IA local con Ollama. Esta versión mini extrae únicamente la pieza del sprint board para poder ser desplegada de forma individual mientras el resto del sistema no está aún listo para producción.
