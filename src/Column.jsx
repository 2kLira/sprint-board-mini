import { useState } from 'react';
import Card from './Card.jsx';

function Column({ column, cards, onMoveCard, onDeleteCard }) {
  // Flag para saber si hay algo siendo arrastrado encima, para resaltar la columna visualmente
  const [isDragOver, setIsDragOver] = useState(false);

  // Necesario para que el browser permita soltar algo aquí
  function handleDragOver(event) {
    event.preventDefault();
    setIsDragOver(true);
  }

  // Cuando el cursor sale de la columna, quitar el resaltado
  function handleDragLeave() {
    setIsDragOver(false);
  }

  // Cuando soltamos una tarjeta encima de esta columna
  function handleDrop(event) {
    event.preventDefault();
    setIsDragOver(false);
    const cardId = Number(event.dataTransfer.getData('cardId'));
    onMoveCard(cardId, column.id);
  }

  // Sumar todos los story points de la columna para mostrar en el header
  const totalPoints = cards.reduce((sum, c) => sum + (c.storyPoints || 0), 0);

  return (
    <div
      className={`column ${isDragOver ? 'column-drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2>{column.name}</h2>
        <span className="column-stats">
          {cards.length} · {totalPoints} SP
        </span>
      </div>

      <div className="column-cards">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onDelete={onDeleteCard}
          />
        ))}

        {cards.length === 0 && (
          <p className="empty-column">Sin tarjetas</p>
        )}
      </div>
    </div>
  );
}

export default Column;
