import { useState, useEffect } from 'react';
import Board from './Board.jsx';
import NewCardForm from './NewCardForm.jsx';
import { initialCards } from './initialData.js';

// Las columnas del sprint board, en el orden que se muestran de izquierda a derecha.
const COLUMNS = [
  { id: 'backlog', name: 'Backlog' },
  { id: 'todo', name: 'To Do' },
  { id: 'inProgress', name: 'In Progress' },
  { id: 'done', name: 'Done' },
];

// Key para guardar las tarjetas en localStorage del navegador.
const STORAGE_KEY = 'sprintBoardCards';

function App() {
  // Inicializar el estado. Si hay algo en localStorage, usar eso, si no, los datos de ejemplo.
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        // Si el JSON está corrupto por alguna razón, regresar a los datos de ejemplo.
        console.warn('No se pudieron leer las tarjetas guardadas, usando datos por defecto');
        return initialCards;
      }
    }
    return initialCards;
  });

  // Cada vez que cards cambia, guardar el estado en localStorage.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards]);

  // Agregar una nueva tarjeta. Por defecto se mete al backlog.
  function addCard(cardData) {
    const newCard = {
      id: Date.now(), // id único basado en el timestamp actual
      title: cardData.title,
      description: cardData.description,
      storyPoints: cardData.storyPoints,
      priority: cardData.priority,
      column: 'backlog',
    };
    setCards([...cards, newCard]);
  }

  // Mover una tarjeta a otra columna. La llama el drag & drop.
  function moveCard(cardId, newColumn) {
    setCards(cards.map(c =>
      c.id === cardId ? { ...c, column: newColumn } : c
    ));
  }

  // Borrar una tarjeta por su id.
  function deleteCard(cardId) {
    setCards(cards.filter(c => c.id !== cardId));
  }

  // Restaurar los datos de ejemplo (pregunta primero al usuario).
  function resetBoard() {
    const ok = window.confirm('Esto va a borrar tus tarjetas actuales y restaurar las de ejemplo. ¿Continuar?');
    if (ok) {
      setCards(initialCards);
    }
  }

  // Total de story points del sprint (todas las tarjetas excepto las del backlog).
  const sprintPoints = cards
    .filter(c => c.column !== 'backlog')
    .reduce((sum, c) => sum + (c.storyPoints || 0), 0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sprint Board</h1>
        <p className="subtitle">Versión mini del PMS – Tech Mahindra</p>
        <p className="sprint-summary">
          <strong>{cards.length}</strong> tarjetas totales · <strong>{sprintPoints}</strong> SP en sprint
        </p>
      </header>

      <NewCardForm onAddCard={addCard} />

      <Board
        columns={COLUMNS}
        cards={cards}
        onMoveCard={moveCard}
        onDeleteCard={deleteCard}
      />

      <footer className="app-footer">
        <button onClick={resetBoard} className="reset-btn">
          Reiniciar con datos de ejemplo
        </button>
        <p className="footer-note">
          Las tarjetas se guardan localmente en este navegador (localStorage).
        </p>
      </footer>
    </div>
  );
}

export default App;

// Probado manualmente:
// - Crear tarjeta nueva → aparece en backlog
// - Arrastrar tarjeta entre columnas → se mueve correctamente
// - Borrar tarjeta → desaparece y el contador se actualiza
// - Recargar la página → las tarjetas persisten (localStorage funciona)
// - Botón reset → vuelve a los datos de ejemplo después de confirmar
