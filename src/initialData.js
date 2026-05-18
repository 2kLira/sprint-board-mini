// Datos de ejemplo para que el board no esté vacío la primera vez que se abre.
// Tomé los nombres de las tareas reales del PMS para que tenga sentido con el proyecto del equipo.

export const initialCards = [
  {
    id: 1,
    title: 'Diseñar pantalla de login',
    description: 'Mockups y prototipo en Figma',
    storyPoints: 3,
    priority: 'high',
    column: 'done',
  },
  {
    id: 2,
    title: 'Implementar autenticación con JWT',
    description: 'Backend Express con argon2',
    storyPoints: 8,
    priority: 'high',
    column: 'inProgress',
  },
  {
    id: 3,
    title: 'CRUD de proyectos',
    description: 'Endpoints REST para proyectos',
    storyPoints: 5,
    priority: 'medium',
    column: 'todo',
  },
  {
    id: 4,
    title: 'Conectar WebSocket de notificaciones',
    description: 'Servidor ws en puerto separado',
    storyPoints: 3,
    priority: 'medium',
    column: 'todo',
  },
  {
    id: 5,
    title: 'Documentación técnica',
    description: 'README + diagrama de arquitectura',
    storyPoints: 2,
    priority: 'low',
    column: 'backlog',
  },
  {
    id: 6,
    title: 'Probar agente IA con Ollama',
    description: 'Modelo llama3.2:3b en local',
    storyPoints: 5,
    priority: 'low',
    column: 'backlog',
  },
];
