import { useState } from 'react';

// Formulario para crear tarjetas nuevas. Se abre/cierra con un toggle para no ocupar espacio cuando no se usa.
function NewCardForm({ onAddCard }) {
  // Estado del formulario
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [storyPoints, setStoryPoints] = useState(1);
  const [priority, setPriority] = useState('medium');
  const [isOpen, setIsOpen] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    // Validación mínima: que tenga título
    if (!title.trim()) {
      alert('La tarjeta necesita un título');
      return;
    }

    onAddCard({
      title: title.trim(),
      description: description.trim(),
      storyPoints: Number(storyPoints),
      priority: priority,
    });

    // Limpiar el form y cerrarlo
    setTitle('');
    setDescription('');
    setStoryPoints(1);
    setPriority('medium');
    setIsOpen(false);
  }

  // Si está cerrado, solo mostramos el botón para abrirlo
  if (!isOpen) {
    return (
      <div className="new-card-toggle">
        <button onClick={() => setIsOpen(true)} className="add-btn">
          + Nueva tarjeta
        </button>
      </div>
    );
  }

  return (
    <form className="new-card-form" onSubmit={handleSubmit}>
      <h3>Crear nueva tarjeta</h3>

      <div className="form-row">
        <label>Título</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="ej. Implementar pantalla de login"
          autoFocus
        />
      </div>

      <div className="form-row">
        <label>Descripción</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Detalles de la tarea (opcional)"
          rows="2"
        />
      </div>

      <div className="form-row-inline">
        <div>
          <label>Story Points</label>
          <select value={storyPoints} onChange={e => setStoryPoints(e.target.value)}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="8">8</option>
            <option value="13">13</option>
          </select>
        </div>
        <div>
          <label>Prioridad</label>
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">Crear</button>
        <button type="button" onClick={() => setIsOpen(false)} className="cancel-btn">
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default NewCardForm;
