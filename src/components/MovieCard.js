import React from "react";
import { Link } from "react-router-dom";
import './MovieCard.css';

const MovieCard = ({ id, title, image }) => {
    return (
        <div className="movie-card">
            <Link to={`/movie/${id}`}>
                <h3>{title}</h3>
                <img src={image} alt={title} />
            </Link>
        </div>
    );
};

export default MovieCard;
