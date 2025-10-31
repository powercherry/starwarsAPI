import React from "react";
import MovieCard from "./MovieCard";
import './FilmsGrid.css';

//objeto con las imagenes de las peliculas
const movieImages = {
    1: "/filmsImg/1.jpg",
    2: "/filmsImg/2.jpg",
    3: "/filmsImg/3.jpg",
    4: "/filmsImg/4.jpg",
    5: "/filmsImg/5.jpg",
    6: "/filmsImg/6.jpg",
};

// Muestra todas las películas en una cuadrícula
const FilmsGrid = ({ films }) => {
    return (
        <div className="films-grid">
            {films.length > 0 ? (
                films.map((film) => (
                    <MovieCard 
                        key={film.episode_id}
                        id={film.episode_id} 
                        title={film.title}
                        image={movieImages[film.episode_id]}
                    />
                ))
            ) : (
                <p>No films found</p>
            )}
        </div>
    );
};

export default FilmsGrid;

