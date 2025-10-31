import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { fetchMovies } from "../api/swapi";
import "./CharacterDetail.css";

const CharacterDetail = () => {
    const { id } = useParams(); // Obtiene el ID
    const location = useLocation();
    const [character, setCharacter] = useState(null);
    const [loading, setLoading] = useState(true);

    //imagen del estado
    const imageUrl = location.state?.imageUrl || "/placeholder.jpg";

    useEffect(() => {
        const fetchCharacter = async () => {
            try {
                const data = await fetchMovies(`people/${id}`);
                setCharacter(data); //datos de personaje
            } catch (error) {
                console.error("Error fetching character details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCharacter();
    }, [id]);

    if (loading) return <p>Loading character details...</p>;
    if (!character) return <p>Character not found.</p>;

    return (
        <div className="character-detail">
            <div className="image-column">
                <img src={imageUrl} alt={`Character ${character.name}`} className="character-image" />
            </div>
                <div className="text-column">
                <h1>{character.name}</h1>
                <p><h3>Height:</h3> {character.height} cm</p>
                <p><h3>Mass:</h3> {character.mass} kg</p>
                <p><h3>Hair Color:</h3> {character.hair_color}</p>
                <p><h3>Skin Color:</h3> {character.skin_color}</p>
                <p><h3>Eye Color:</h3> {character.eye_color}</p>
                <p><h3>Birth Year:</h3> {character.birth_year}</p>
                <p><h3>Gender:</h3> {character.gender}</p>
            </div>
        </div>
    );
};

export default CharacterDetail;
