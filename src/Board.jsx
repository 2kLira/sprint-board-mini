import Column from './Column.jsx';

// El Board solo se encarga de pintar las columnas. La lógica de mover/borrar la maneja App.
function Board({ columns, cards, onMoveCard, onDeleteCard }) {
  return (
    <div className="board">
      {columns.map(col => {
        // Filtrar las tarjetas que pertenecen a esta columna para pasárselas
        const cardsInColumn = cards.filter(c => c.column === col.id);

        return (
          <Column
            key={col.id}
            column={col}
            cards={cardsInColumn}
            onMoveCard={onMoveCard}
            onDeleteCard={onDeleteCard}
          />
        );
      })}
    </div>
  );
}

export default Board;
