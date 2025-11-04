import { useState } from 'react';
import '../styles/Columna.css';

function Columna({ titulo, tareas, setTareas, estado, calcularDiasRestantes }) {
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [editandoTarea, setEditandoTarea] = useState(null);
  const [textoEditado, setTextoEditado] = useState('');
  const [fechaEditada, setFechaEditada] = useState('');

  const moverTarea = (tarea, destino) => {
    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estado] = nuevas[estado].filter((t) => t.id !== tarea.id);
      nuevas[destino] = [...nuevas[destino], tarea];
      return nuevas;
    });
  };

  const handleDragStart = (e, tarea) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.currentTarget);
    e.dataTransfer.setData('tareaId', tarea.id);
    e.dataTransfer.setData('estadoOrigen', estado);
    e.currentTarget.style.opacity = '0.4';
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = '1';
    setDragOverIndex(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('drag-over');

    const tareaId = parseInt(e.dataTransfer.getData('tareaId'));
    const estadoOrigen = e.dataTransfer.getData('estadoOrigen');

    if (estadoOrigen === estado) {
      return;
    }

    setTareas((prev) => {
      const nuevas = { ...prev };
      const tarea = nuevas[estadoOrigen].find(t => t.id === tareaId);
      
      if (tarea) {
        nuevas[estadoOrigen] = nuevas[estadoOrigen].filter(t => t.id !== tareaId);
        nuevas[estado] = [...nuevas[estado], tarea];
      }
      
      return nuevas;
    });
  };

  const eliminarTarea = (tarea) => {
    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estado] = nuevas[estado].filter((t) => t.id !== tarea.id);
      return nuevas;
    });
  };

  const iniciarEdicion = (tarea) => {
    setEditandoTarea(tarea.id);
    setTextoEditado(tarea.texto);
    setFechaEditada(tarea.fechaEntrega || '');
  };

  const guardarEdicion = () => {
    if (textoEditado.trim() === '') {
      alert('El texto de la tarea no puede estar vacío');
      return;
    }

    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estado] = nuevas[estado].map(t => 
        t.id === editandoTarea 
          ? { ...t, texto: textoEditado.trim(), fechaEntrega: fechaEditada || null }
          : t
      );
      return nuevas;
    });

    cancelarEdicion();
  };

  const cancelarEdicion = () => {
    setEditandoTarea(null);
    setTextoEditado('');
    setFechaEditada('');
  };

  const formatearFecha = (fechaISO) => {
    if (!fechaISO) return null;
    const fecha = new Date(fechaISO + 'T00:00:00');
    return fecha.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: 'short' 
    });
  };

  const obtenerClaseUrgencia = (fechaEntrega) => {
    if (estado === 'completada') return '';
    
    if (!fechaEntrega || !calcularDiasRestantes) return '';
    
    const dias = calcularDiasRestantes(fechaEntrega);
    
    if (dias === null) return '';
    if (dias < 0) return 'tarea-vencida';
    if (dias === 0) return 'tarea-urgente-hoy';
    if (dias === 1) return 'tarea-urgente';
    if (dias <= 3) return 'tarea-proxima';
    
    return '';
  };

  const obtenerTextoUrgencia = (fechaEntrega) => {
    if (estado === 'completada') return null;
    
    if (!fechaEntrega || !calcularDiasRestantes) return null;
    
    const dias = calcularDiasRestantes(fechaEntrega);
    
    if (dias === null) return null;
    if (dias < 0) return { texto: '¡Vencida!', emoji: '🔴' };
    if (dias === 0) return { texto: '¡Vence hoy!', emoji: '🚨' };
    if (dias === 1) return { texto: 'Vence mañana', emoji: '⚠️' };
    
    return null;
  };

  const getColorClase = () => {
    switch(estado) {
      case 'pendiente':
        return 'columna-pendiente';
      case 'progreso':
        return 'columna-progreso';
      case 'completada':
        return 'columna-completada';
      default:
        return '';
    }
  };

  return (
    <div 
      className={`columna ${getColorClase()}`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h2 className="columna-titulo">{titulo}</h2>
      <div className="tareas-count">
        {tareas.length} {tareas.length === 1 ? 'tarea' : 'tareas'}
      </div>
      <div className="tareas-lista">
        {tareas.length === 0 ? (
          <div className="columna-vacia">
            Arrastra tareas aquí o agrega nuevas
          </div>
        ) : (
          tareas.map((tarea) => {
            const urgencia = obtenerTextoUrgencia(tarea.fechaEntrega);
            const claseUrgencia = obtenerClaseUrgencia(tarea.fechaEntrega);
            
            return (
              <div 
                key={tarea.id} 
                className={`tarea-card ${claseUrgencia}`}
                draggable="true"
                onDragStart={(e) => handleDragStart(e, tarea)}
                onDragEnd={handleDragEnd}
              >
                <div className="tarea-drag-handle" title="Arrastra para mover">
                  ⋮⋮
                </div>
                <div className="tarea-contenido">
                  {editandoTarea === tarea.id ? (
                    <div className="tarea-edicion-form">
                      <input
                        type="text"
                        value={textoEditado}
                        onChange={(e) => setTextoEditado(e.target.value)}
                        className="tarea-input-editar"
                        placeholder="Nombre de la tarea"
                        autoFocus
                      />
                      <input
                        type="date"
                        value={fechaEditada}
                        onChange={(e) => setFechaEditada(e.target.value)}
                        className="tarea-fecha-editar"
                        title="Fecha de entrega"
                      />
                      <div className="tarea-edicion-botones">
                        <button
                          onClick={guardarEdicion}
                          className="btn-guardar-tarea"
                          title="Guardar cambios"
                        >
                          ✓ Guardar
                        </button>
                        <button
                          onClick={cancelarEdicion}
                          className="btn-cancelar-tarea"
                          title="Cancelar edición"
                        >
                          ✕ Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {urgencia && estado !== 'completada' && (
                        <div className="tarea-badge-urgencia">
                          {urgencia.emoji} {urgencia.texto}
                        </div>
                      )}
                      <p className="tarea-texto">{tarea.texto}</p>
                      {tarea.fechaEntrega && (
                        <div className="tarea-fecha-entrega">
                          📅 {formatearFecha(tarea.fechaEntrega)}
                        </div>
                      )}
                      <div className="tarea-botones">
                        <button
                          onClick={() => iniciarEdicion(tarea)}
                          className="btn-editar-tarea"
                          title="Editar tarea"
                        >
                          ✏️
                        </button>
                        {estado !== 'pendiente' && (
                          <button 
                            onClick={() => moverTarea(tarea, 'pendiente')}
                            className="btn-mover btn-pendiente"
                            title="Mover a Pendiente"
                          >
                            ⬅ Pendiente
                          </button>
                        )}
                        {estado !== 'progreso' && (
                          <button 
                            onClick={() => moverTarea(tarea, 'progreso')}
                            className="btn-mover btn-progreso"
                            title="Mover a Progreso"
                          >
                            🔄 Progreso
                          </button>
                        )}
                        {estado !== 'completada' && (
                          <button 
                            onClick={() => moverTarea(tarea, 'completada')}
                            className="btn-mover btn-completada"
                            title="Completar"
                          >
                            ✅ Completar
                          </button>
                        )}
                        <button 
                          onClick={() => eliminarTarea(tarea)}
                          className="btn-eliminar"
                          title="Eliminar tarea"
                        >
                          🗑️
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Columna;


