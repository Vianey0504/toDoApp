import { useState, useEffect } from "react";
import "./Tarea.css";

 const Tarea = () =>  {
  // Estado de las tareas
  const [tareas, setTareas] = useState(() => {
    // Cargar desde LocalStorage si existen
    const guardadas = localStorage.getItem("tareas");
    return guardadas ? JSON.parse(guardadas) : [];
  });

  const [texto, setTexto] = useState(""); // Para el input
  const [filtro, setFiltro] = useState("todas"); // todas | completadas | pendientes

  // Guardar en LocalStorage cuando cambien las tareas
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  // Agregar tarea
  const agregarTarea = () => {
    if (texto.trim() === "") return;
    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false,
    };
    //agregamos tarea al array
    setTareas([...tareas, nuevaTarea]);
    //limpiamos input
    setTexto("");
  };

  // Cambiar estado completada
  const toggleTarea = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  // Eliminar tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  // Filtrar tareas
  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "completadas") return t.completada;
    if (filtro === "pendientes") return !t.completada;
    return true;
  });

  return (
    <div className="app">
      <h1>📋 Lista de Tareas</h1>

      {/* Input para agregar */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Escribe una tarea..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && agregarTarea()}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      {/* Filtros */}
      <div className="filtros">
        <button
          className={filtro === "todas" ? "activo" : ""}
          onClick={() => setFiltro("todas")}
        >
          Todas
        </button>
        <button
          className={filtro === "pendientes" ? "activo" : ""}
          onClick={() => setFiltro("pendientes")}
        >
          Pendientes
        </button>
        <button
          className={filtro === "completadas" ? "activo" : ""}
          onClick={() => setFiltro("completadas")}
        >
          Completadas
        </button>
      </div>

      {/* Lista de tareas */}
      <ul className="lista">
        {tareasFiltradas.length === 0 ? (
          <p className="vacio">No hay tareas</p>
        ) : (
          tareasFiltradas.map((t) => (
            <li key={t.id} className={t.completada ? "completada" : ""}>
              <span onClick={() => toggleTarea(t.id)}>{t.texto}</span>
                <button className="completar" onClick={() => toggleTarea(t.id)}>
                    {!t.completada ? "✔️": ""}
                </button>

              <button className="eliminar" onClick={() => eliminarTarea(t.id)}>
                ❌
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Tarea;