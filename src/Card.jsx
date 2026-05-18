// Tarjeta individual del board. Es arrastrable con HTML5 drag and drop.
function Card({ card, onDelete }) {
  // Al iniciar el arrastre, guardar el id de la tarjeta para que la columna destino sepa cuál mover
  function handleDragStart(event) {
    event.dataTransfer.setData('cardId', card.id);
    event.dataTransfer.effectAllowed = 'move';
  }

  // Traducir la prioridad inglesa al español para mostrarla bonita
  const priorityLabels = {
    high: 'Alta',
    medium: 'Media',
    low: 'Baja',
  };

  return (
    <div
      className={`card priority-${card.priority}`}
      draggable
      onDragStart={handleDragStart}
    >
      <div className="card-header">
        <h3>{card.title}</h3>
        <button
          className="delete-btn"
          onClick={() => onDelete(card.id)}
          title="Eliminar tarjeta"
          aria-label="Eliminar tarjeta"
        >
          ×
        </button>
      </div>

      {card.description && (
        <p className="card-description">{card.description}</p>
      )}

      <div className="card-footer">
        <span className={`priority-badge priority-${card.priority}`}>
          {priorityLabels[card.priority] || card.priority}
        </span>
        <span className="story-points">{card.storyPoints} SP</span>
      </div>
    </div>
  );
}

export default Card;
