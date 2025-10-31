import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CharacterCarousel from "./CharacterCarousel";
import "./MovieDetail.css";

const MovieDetail = ({ movies = [] }) => {
    const { id } = useParams(); // Obtener el id
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [characterIds, setCharacterIds] = useState([]);

    useEffect(() => {
        //Buscar peli por id
        const selectedMovie = movies.find(
            (film) => film.episode_id.toString() === id
        );

        if (selectedMovie) {
            setMovie(selectedMovie);
            const ids = selectedMovie.characters.map((url) =>
                url.split("/").reverse()[1]
            );
            setCharacterIds(ids);
        }

        setLoading(false);
    }, [id, movies]);

    if (loading) return <p>Loading...</p>;
    if (!movie) return <p>Movie not found</p>;

    return (
        <div className="movie-detail">
            <div className="image-column">
                <img
                    src={`/filmsImg/${movie.episode_id}.jpg`}
                    alt={`Poster of ${movie.title}`}
                    className="movie-image"
                />
            </div>
            <div className="text-column">
                <div className="title">
                    <h2>{movie.title}</h2>
                    <h2>{movie.release_date.split("-")[0]}</h2>
                </div>
                <p>
                    <h3>Director:</h3> {movie.director}
                </p>
                <p>
                    <h3>Producer:</h3> {movie.producer}
                </p>
                <p>
                    <h3>Opening Crawl:</h3>
                </p>
                <p className="opening-crawl">{movie.opening_crawl}</p>
                <h3>Characters</h3>
                <div className="characters">
                    <CharacterCarousel characterIds={characterIds} />
                </div>
            </div>
        </div>
    );
};

export default MovieDetail;
