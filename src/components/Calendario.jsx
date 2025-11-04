import { useState } from 'react';
import '../styles/Calendario.css';

function Calendario({ tareas }) {
  const [fechaActual, setFechaActual] = useState(new Date());

  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const obtenerDiasDelMes = () => {
    const año = fechaActual.getFullYear();
    const mes = fechaActual.getMonth();
    
    const primerDia = new Date(año, mes, 1);
    const ultimoDia = new Date(año, mes + 1, 0);
    
    const diasEnMes = ultimoDia.getDate();
    const primerDiaSemana = primerDia.getDay();
    
    const dias = [];
    
    for (let i = 0; i < primerDiaSemana; i++) {
      dias.push(null);
    }
    
    for (let dia = 1; dia <= diasEnMes; dia++) {
      dias.push(dia);
    }
    
    return dias;
  };

  const cambiarMes = (direccion) => {
    const nuevaFecha = new Date(fechaActual);
    nuevaFecha.setMonth(nuevaFecha.getMonth() + direccion);
    setFechaActual(nuevaFecha);
  };

  const esHoy = (dia) => {
    if (!dia) return false;
    const hoy = new Date();
    return (
      dia === hoy.getDate() &&
      fechaActual.getMonth() === hoy.getMonth() &&
      fechaActual.getFullYear() === hoy.getFullYear()
    );
  };

  const obtenerTareasDelDia = (dia) => {
    if (!dia || !tareas) return [];
    
    const fechaBuscada = `${fechaActual.getFullYear()}-${String(fechaActual.getMonth() + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    
    const todasLasTareas = [];
    Object.keys(tareas).forEach(estado => {
      tareas[estado].forEach(tarea => {
        if (tarea.fechaEntrega === fechaBuscada) {
          todasLasTareas.push({ ...tarea, estado });
        }
      });
    });
    
    return todasLasTareas;
  };

  const obtenerColorEstado = (estado) => {
    switch(estado) {
      case 'pendiente': return '#E74C3C';
      case 'progreso': return '#F2C94C';
      case 'completada': return '#6FCF97';
      default: return '#999';
    }
  };

  const dias = obtenerDiasDelMes();

  return (
    <div className="calendario-container">
      <div className="calendario-card">
        <div className="calendario-header">
          <button 
            onClick={() => cambiarMes(-1)} 
            className="calendario-btn"
            title="Mes anterior"
          >
            ◀
          </button>
          <h3 className="calendario-titulo">
            📅 {meses[fechaActual.getMonth()]} {fechaActual.getFullYear()}
          </h3>
          <button 
            onClick={() => cambiarMes(1)} 
            className="calendario-btn"
            title="Mes siguiente"
          >
            ▶
          </button>
        </div>

        <div className="calendario-grid">
          {diasSemana.map((dia, index) => (
            <div key={index} className="calendario-dia-semana">
              {dia}
            </div>
          ))}

          {dias.map((dia, index) => {
            const tareasDelDia = obtenerTareasDelDia(dia);
            const tieneTareas = tareasDelDia.length > 0;
            
            return (
              <div
                key={index}
                className={`calendario-dia ${dia ? 'activo' : 'vacio'} ${esHoy(dia) ? 'hoy' : ''} ${tieneTareas ? 'con-tareas' : ''}`}
                title={tieneTareas ? `${tareasDelDia.length} tarea(s): ${tareasDelDia.map(t => t.texto).join(', ')}` : ''}
              >
                <div className="calendario-dia-numero">{dia || ''}</div>
                {tieneTareas && (
                  <div className="calendario-dia-indicadores">
                    {tareasDelDia.map((tarea, idx) => (
                      <div
                        key={idx}
                        className="calendario-indicador"
                        style={{ backgroundColor: obtenerColorEstado(tarea.estado) }}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calendario;

