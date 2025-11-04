import { useState } from 'react';
import '../styles/NuevaTarea.css';

function NuevaTarea({ setTareas }) {
  const [texto, setTexto] = useState('');
  const [fechaEntrega, setFechaEntrega] = useState('');

  const agregar = () => {
    if (texto.trim() !== '') {
      const nuevaTarea = {
        id: Date.now(),
        texto: texto.trim(),
        fechaEntrega: fechaEntrega || null,
        fechaCreacion: new Date().toISOString()
      };
      
      setTareas((prev) => ({ 
        ...prev, 
        pendiente: [...prev.pendiente, nuevaTarea] 
      }));
      
      setTexto('');
      setFechaEntrega('');
    }
  };

  const manejarKeyPress = (e) => {
    if (e.key === 'Enter') {
      agregar();
    }
  };

  return (
    <div className="nueva-tarea-container">
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyPress={manejarKeyPress}
        className="nueva-tarea-input"
      />
      <input
        type="date"
        value={fechaEntrega}
        onChange={(e) => setFechaEntrega(e.target.value)}
        className="nueva-tarea-fecha"
        title="Fecha de entrega"
      />
      <button onClick={agregar} className="nueva-tarea-button">
        Agregar
      </button>
    </div>
  );
}

export default NuevaTarea;


