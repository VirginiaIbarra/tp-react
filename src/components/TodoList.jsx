import { useState } from "react";

function TodoList() {

  const [texto, setTexto] = useState("");

  const [tareas, setTareas] = useState([]);

  function agregarTarea() {

    if (texto.trim() === "") {
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      texto: texto,
      completada: false
    };

    setTareas([...tareas, nuevaTarea]);

    setTexto("");
  }

  function eliminarTarea(id) {

    const nuevasTareas = tareas.filter(
      (tarea) => tarea.id !== id
    );

    setTareas(nuevasTareas);
  }

  function toggleCompleta(id) {

    const tareasActualizadas = tareas.map((tarea) => {

      if (tarea.id === id) {

        return {
          ...tarea,
          completada: !tarea.completada
        };

      }

      return tarea;
    });

    setTareas(tareasActualizadas);
  }

  return (
    <div>

      <h2>Lista de Tareas</h2>

      <input
        type="text"
        placeholder="Nueva tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <ul>

        {
          tareas.map((tarea) => (

            <li key={tarea.id}>

              <span
                onClick={() => toggleCompleta(tarea.id)}
                style={{
                  textDecoration:
                    tarea.completada
                      ? "line-through"
                      : "none"
                }}
              >
                {tarea.texto}
              </span>

              <button
                onClick={() => eliminarTarea(tarea.id)}
              >
                Eliminar
              </button>

            </li>

          ))
        }

      </ul>

    </div>
  );
}

export default TodoList;