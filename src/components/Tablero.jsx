import { useState, useEffect } from 'react';
import Columna from './Columna';
import NuevaTarea from './NuevaTarea';
import Calendario from './Calendario';
import ListadoTareas from './ListadoTareas';
import '../styles/Tablero.css';

function Tablero({ usuario, onLogout }) {
  const [tareas, setTareas] = useState({
    pendiente: [
      { id: 1, texto: 'Diseñar logo', fechaEntrega: '2025-11-10', fechaCreacion: new Date().toISOString() },
      { id: 2, texto: 'Configurar entorno React', fechaEntrega: '2025-11-15', fechaCreacion: new Date().toISOString() }
    ],
    progreso: [
      { id: 3, texto: 'Crear componentes base', fechaEntrega: '2025-11-08', fechaCreacion: new Date().toISOString() }
    ],
    completada: [
      { id: 4, texto: 'Inicializar repositorio', fechaEntrega: '2025-11-05', fechaCreacion: new Date().toISOString() }
    ]
  });

  useEffect(() => {
    verificarTareasUrgentes();
  }, [tareas]);

  const verificarTareasUrgentes = () => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    const tareasUrgentes = [];
    
    ['pendiente', 'progreso'].forEach(estado => {
      tareas[estado].forEach(tarea => {
        if (tarea.fechaEntrega) {
          const fechaEntrega = new Date(tarea.fechaEntrega + 'T00:00:00');
          const diasRestantes = Math.ceil((fechaEntrega - hoy) / (1000 * 60 * 60 * 24));
          
          if (diasRestantes <= 1 && diasRestantes >= 0) {
            tareasUrgentes.push({
              ...tarea,
              estado,
              diasRestantes
            });
          }
        }
      });
    });
    
    if (tareasUrgentes.length > 0) {
      mostrarAlertaUrgente(tareasUrgentes);
    }
  };

  const mostrarAlertaUrgente = (tareasUrgentes) => {
    const mensajes = tareasUrgentes.map(tarea => {
      const dias = tarea.diasRestantes;
      const urgencia = dias === 0 ? '¡HOY!' : 'mañana';
      return `• ${tarea.texto} - Vence ${urgencia}`;
    });
    
    const mensaje = `⚠️ TAREAS URGENTES:\n\n${mensajes.join('\n')}`;
    
    if (!sessionStorage.getItem('alertaMostrada')) {
      alert(mensaje);
      sessionStorage.setItem('alertaMostrada', 'true');
    }
  };

  const calcularDiasRestantes = (fechaEntrega) => {
    if (!fechaEntrega) return null;
    
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaEntregaDate = new Date(fechaEntrega + 'T00:00:00');
    
    return Math.ceil((fechaEntregaDate - hoy) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="tablero-container">
      <header className="tablero-header">
        <h1 className="tablero-titulo">🗂️ Mi Tablero Trello</h1>
        <div className="usuario-info">
          <span className="usuario-nombre">👤 {usuario}</span>
          <button onClick={onLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div className="nueva-tarea-wrapper">
        <NuevaTarea setTareas={setTareas} />
      </div>

      <ListadoTareas tareas={tareas} setTareas={setTareas} />

      <div className="columnas-container">
        <Columna 
          titulo="📋 Pendiente" 
          tareas={tareas.pendiente} 
          setTareas={setTareas} 
          estado="pendiente"
          calcularDiasRestantes={calcularDiasRestantes}
        />
        <Columna 
          titulo="🔄 En progreso" 
          tareas={tareas.progreso} 
          setTareas={setTareas} 
          estado="progreso"
          calcularDiasRestantes={calcularDiasRestantes}
        />
        <Columna 
          titulo="✅ Completada" 
          tareas={tareas.completada} 
          setTareas={setTareas} 
          estado="completada"
          calcularDiasRestantes={calcularDiasRestantes}
        />
      </div>

      <Calendario tareas={tareas} />
    </div>
  );
}

export default Tablero;


