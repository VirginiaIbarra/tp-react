import { useState } from "react";

function BuscadorPeliculas() {

  const peliculas = [
    "Batman",
    "Spider-Man",
    "Interstellar",
    "Inception",
    "Avatar",
    "Titanic",
    "The Matrix",
    "Joker"
  ];

  const [busqueda, setBusqueda] = useState("");

  const peliculasFiltradas = peliculas.filter((pelicula) =>
    pelicula.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h2>Buscador de Películas</h2>

      <input
        type="text"
        placeholder="Buscar..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {
        peliculasFiltradas.length > 0 ? (

          <ul>

            {
              peliculasFiltradas.map((pelicula, index) => (
                <li key={index}>
                  {pelicula}
                </li>
              ))
            }

          </ul>

        ) : (

          <p>Sin resultados</p>

        )
      }

    </div>
  );
}

export default BuscadorPeliculas;