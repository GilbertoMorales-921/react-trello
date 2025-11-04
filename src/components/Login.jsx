import { useState } from 'react';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);

  const manejarLogin = (e) => {
    e.preventDefault();
    
    if (usuario.trim() === '' || contrasena.trim() === '') {
      setError('Por favor, completa todos los campos');
      return;
    }

    if (contrasena.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres');
      return;
    }

    setError('');
    onLogin(usuario);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">🗂️ Trello Login</h1>
        <form onSubmit={manejarLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="usuario">Usuario</label>
            <input
              type="text"
              id="usuario"
              placeholder="Ingresa tu usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="contrasena">Contraseña</label>
            <div className="password-input-wrapper">
              <input
                type={mostrarContrasena ? "text" : "password"}
                id="contrasena"
                placeholder="Ingresa tu contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                className="form-input password-input"
              />
              <button
                type="button"
                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                className="toggle-password-btn"
                title={mostrarContrasena ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {mostrarContrasena ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Iniciar Sesión
          </button>
        </form>
        
        <p className="login-info">Usa cualquier usuario y contraseña de 4+ caracteres</p>
      </div>
    </div>
  );
}

export default Login;


