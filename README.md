# 📋 Gestor de Tareas - Clon de Trello

Una aplicación web moderna e intuitiva para gestionar tus tareas diarias usando el método Kanban. Organiza tu trabajo en tres estados: Pendiente, En Progreso y Completada.

## ✨ Características

- **Autenticación Simple**: Sistema de login para acceso personalizado
- **Tablero Kanban**: Organiza tus tareas visualmente en tres columnas
- **Gestión Completa**: Crea, edita, mueve y elimina tareas fácilmente
- **Fechas de Entrega**: Asigna fechas límite a tus tareas
- **Alertas Inteligentes**: Recibe notificaciones de tareas urgentes
- **Calendario Visual**: Visualiza tus tareas en un calendario mensual
- **Drag & Drop**: Arrastra y suelta tareas entre columnas
- **Estadísticas**: Contador de tareas por estado
- **Diseño Responsive**: Funciona perfectamente en móviles y escritorio

## 🚀 Inicio Rápido

### Instalación

```bash
cd react-trello
npm install
```

### Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Credenciales de acceso

Puedes usar cualquier nombre de usuario con una contraseña de mínimo 4 caracteres.

**Ejemplo:**
- Usuario: `admin`
- Contraseña: `1234`

## 📖 Cómo usar

1. **Inicia sesión** con tus credenciales
2. **Agrega una nueva tarea** usando el formulario en la parte superior
3. **Asigna una fecha** de entrega (opcional)
4. **Arrastra las tareas** entre columnas según su progreso
5. **Edita tareas** haciendo clic en el ícono de lápiz
6. **Elimina tareas** con el ícono de papelera
7. **Visualiza tu calendario** para ver las fechas de entrega

## 🎨 Paleta de Colores

- **Rojo** `#E74C3C`: Tareas pendientes
- **Amarillo** `#F2C94C`: Tareas en progreso
- **Verde** `#6FCF97`: Tareas completadas

## 🛠️ Tecnologías

- **React 18** - Framework de JavaScript
- **Vite** - Herramienta de construcción ultrarrápida
- **CSS3** - Estilos modernos con Flexbox y Grid
- **Hooks** - useState y useEffect para gestión de estado

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Login.jsx          # Pantalla de autenticación
│   ├── Tablero.jsx        # Componente principal del tablero
│   ├── Columna.jsx        # Columnas del Kanban
│   ├── NuevaTarea.jsx     # Formulario para crear tareas
│   ├── ListadoTareas.jsx  # Vista de lista con estadísticas
│   └── Calendario.jsx     # Vista de calendario mensual
├── styles/
│   ├── Login.css
│   ├── Tablero.css
│   ├── Columna.css
│   ├── NuevaTarea.css
│   ├── ListadoTareas.css
│   └── Calendario.css
├── App.jsx               # Componente raíz
└── main.jsx             # Punto de entrada
```

## 🎯 Funcionalidades Destacadas

### Sistema de Alertas
El sistema detecta automáticamente tareas que vencen hoy o mañana y te notifica al cargar la aplicación.

### Drag & Drop Intuitivo
Arrastra las tarjetas de tareas entre columnas para cambiar su estado de manera visual y rápida.

### Vista de Calendario
Visualiza todas tus tareas en un calendario mensual con indicadores de color según el estado.

### Edición en Línea
Edita el nombre y fecha de entrega de cualquier tarea directamente desde el tablero o la lista.

## 💻 Comandos Disponibles

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 🔧 Configuración

El proyecto usa Vite como build tool. Puedes ajustar la configuración en `vite.config.js`.

## 🌟 Mejoras Futuras

Algunas ideas para extender la funcionalidad:

- Persistencia de datos con localStorage o base de datos
- Sistema de usuarios con backend
- Múltiples tableros
- Etiquetas y categorías de colores
- Búsqueda y filtros avanzados
- Modo oscuro
- Compartir tableros con otros usuarios
- Adjuntar archivos a las tareas
- Comentarios en tareas
- Historial de cambios

## 📄 Licencia

Este proyecto fue creado con fines educativos.

## 🤝 Contribuciones

Si encuentras algún error o tienes sugerencias, siéntete libre de abrir un issue o pull request.

---

Hecho con ❤️ usando React + Vite
