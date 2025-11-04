import { useState } from 'react';
import Login from './components/Login';
import Tablero from './components/Tablero';
import './App.css';

function App() {
  const [usuarioActivo, setUsuarioActivo] = useState(null);

  const manejarLogin = (usuario) => {
    setUsuarioActivo(usuario);
  };

  const manejarLogout = () => {
    setUsuarioActivo(null);
  };

  return (
    <div className="App">
      {usuarioActivo ? (
        <Tablero usuario={usuarioActivo} onLogout={manejarLogout} />
      ) : (
        <Login onLogin={manejarLogin} />
      )}
    </div>
  );
}

export default App;
