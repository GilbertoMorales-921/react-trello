import { useState } from 'react';
import '../styles/ListadoTareas.css';

function ListadoTareas({ tareas, setTareas }) {
  const [editando, setEditando] = useState(null);
  const [textoEditado, setTextoEditado] = useState('');
  const [fechaEditada, setFechaEditada] = useState('');

  const todasLasTareas = [
    ...tareas.pendiente.map(t => ({ ...t, estado: 'pendiente' })),
    ...tareas.progreso.map(t => ({ ...t, estado: 'progreso' })),
    ...tareas.completada.map(t => ({ ...t, estado: 'completada' }))
  ];

  const iniciarEdicion = (tarea) => {
    setEditando(tarea.id);
    setTextoEditado(tarea.texto);
    setFechaEditada(tarea.fechaEntrega || '');
  };

  const guardarEdicion = (tareaId, estadoOriginal) => {
    if (textoEditado.trim() === '') {
      alert('La tarea no puede estar vacía');
      return;
    }

    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estadoOriginal] = nuevas[estadoOriginal].map(t => 
        t.id === tareaId ? { ...t, texto: textoEditado.trim(), fechaEntrega: fechaEditada || null } : t
      );
      return nuevas;
    });

    setEditando(null);
    setTextoEditado('');
    setFechaEditada('');
  };

  const cancelarEdicion = () => {
    setEditando(null);
    setTextoEditado('');
    setFechaEditada('');
  };

  const eliminarTarea = (tareaId, estado) => {
    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estado] = nuevas[estado].filter((t) => t.id !== tareaId);
      return nuevas;
    });
  };

  const formatearFecha = (fechaISO) => {
    if (!fechaISO) return 'Sin fecha';
    const fecha = new Date(fechaISO + 'T00:00:00');
    return fecha.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: 'short',
      year: 'numeric'
    });
  };

  const obtenerColorEstado = (estado) => {
    switch(estado) {
      case 'pendiente':
        return '#E74C3C';
      case 'progreso':
        return '#F2C94C';
      case 'completada':
        return '#6FCF97';
      default:
        return '#fff';
    }
  };

  const obtenerNombreEstado = (estado) => {
    switch(estado) {
      case 'pendiente':
        return 'Pendiente';
      case 'progreso':
        return 'En Progreso';
      case 'completada':
        return 'Completada';
      default:
        return estado;
    }
  };

  return (
    <div className="listado-container">
      <div className="listado-header">
        <h2 className="listado-titulo">Lista de Tareas</h2>
        
        <div className="estadisticas-container">
          <div className="estadistica-card pendiente-stat">
            <span className="estadistica-label">Pendientes</span>
            <span className="estadistica-numero">{tareas.pendiente.length}</span>
          </div>
          <div className="estadistica-card progreso-stat">
            <span className="estadistica-label">En Progreso</span>
            <span className="estadistica-numero">{tareas.progreso.length}</span>
          </div>
          <div className="estadistica-card completada-stat">
            <span className="estadistica-label">Completadas</span>
            <span className="estadistica-numero">{tareas.completada.length}</span>
          </div>
          <div className="estadistica-card total-stat">
            <span className="estadistica-label">Total</span>
            <span className="estadistica-numero">{todasLasTareas.length}</span>
          </div>
        </div>
      </div>

      <div className="listado-tareas">
        {todasLasTareas.length === 0 ? (
          <div className="listado-vacio">
            <div className="vacio-icono">📋</div>
            <p className="vacio-titulo">No hay tareas creadas aún</p>
            <p className="vacio-subtitulo">Usa el formulario de arriba para agregar tu primera tarea</p>
          </div>
        ) : (
          <div className="tareas-grid">
            {todasLasTareas.map((tarea) => (
              <div 
                key={tarea.id} 
                className="tarea-item"
                style={{ borderLeftColor: obtenerColorEstado(tarea.estado) }}
              >
                <div className="tarea-item-header">
                  <span 
                    className="tarea-estado-badge"
                    style={{ backgroundColor: obtenerColorEstado(tarea.estado) }}
                  >
                    {obtenerNombreEstado(tarea.estado)}
                  </span>
                  {tarea.fechaEntrega && (
                    <span className="tarea-item-fecha">
                      📅 {formatearFecha(tarea.fechaEntrega)}
                    </span>
                  )}
                </div>

                {editando === tarea.id ? (
                  <div className="tarea-edicion">
                    <input
                      type="text"
                      value={textoEditado}
                      onChange={(e) => setTextoEditado(e.target.value)}
                      className="tarea-input-edicion"
                      placeholder="Nombre de la tarea"
                      autoFocus
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          guardarEdicion(tarea.id, tarea.estado);
                        }
                      }}
                    />
                    <input
                      type="date"
                      value={fechaEditada}
                      onChange={(e) => setFechaEditada(e.target.value)}
                      className="tarea-fecha-edicion"
                      title="Fecha de entrega"
                    />
                    <div className="tarea-edicion-botones">
                      <button
                        onClick={() => guardarEdicion(tarea.id, tarea.estado)}
                        className="btn-guardar"
                        title="Guardar"
                      >
                        ✓ Guardar
                      </button>
                      <button
                        onClick={cancelarEdicion}
                        className="btn-cancelar"
                        title="Cancelar"
                      >
                        ✕ Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="tarea-item-texto">{tarea.texto}</p>
                    <div className="tarea-item-acciones">
                      <button
                        onClick={() => iniciarEdicion(tarea)}
                        className="btn-accion btn-editar"
                        title="Editar tarea"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => eliminarTarea(tarea.id, tarea.estado)}
                        className="btn-accion btn-eliminar-lista"
                        title="Eliminar tarea"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ListadoTareas;

