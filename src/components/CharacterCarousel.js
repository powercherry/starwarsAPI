import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMovies } from "../api/swapi";
import "./CharacterCarousel.css";

//objeto con las imagenes de los personajes 1-83
const CharacterImages = {
    1: "/charactersImg/1.jpg",
    2: "/charactersImg/2.jpg",
    3: "/charactersImg/3.jpg",
    4: "/charactersImg/4.jpg",
    5: "/charactersImg/5.jpg",
    6: "/charactersImg/6.jpg",
    7: "/charactersImg/7.jpg",
    8: "/charactersImg/8.jpg",
    9: "/charactersImg/9.jpg",
    10: "/charactersImg/10.jpg",
    11: "/charactersImg/11.jpg",
    12: "/charactersImg/12.jpg",
    13: "/charactersImg/13.jpg",
    14: "/charactersImg/14.jpg",
    15: "/charactersImg/15.jpg",
    16: "/charactersImg/16.jpg",
    17: "/charactersImg/17.jpg",
    18: "/charactersImg/18.jpg",
    19: "/charactersImg/19.jpg",
    20: "/charactersImg/20.jpg",
    21: "/charactersImg/21.jpg",
    22: "/charactersImg/22.jpg",
    23: "/charactersImg/23.jpg",
    24: "/charactersImg/24.jpg",
    25: "/charactersImg/25.jpg",
    26: "/charactersImg/26.jpg",
    27: "/charactersImg/27.jpg",
    28: "/charactersImg/28.jpg",
    29: "/charactersImg/29.jpg",
    30: "/charactersImg/30.jpg",
    31: "/charactersImg/31.jpg",
    32: "/charactersImg/32.jpg",
    33: "/charactersImg/33.jpg",
    34: "/charactersImg/34.jpg",
    35: "/charactersImg/35.jpg",
    36: "/charactersImg/36.jpg",
    37: "/charactersImg/37.jpg",
    38: "/charactersImg/38.jpg",
    39: "/charactersImg/39.jpg",
    40: "/charactersImg/40.jpg",
    41: "/charactersImg/41.jpg",
    42: "/charactersImg/42.jpg",
    43: "/charactersImg/43.jpg",
    44: "/charactersImg/44.jpg",
    45: "/charactersImg/45.jpg",
    46: "/charactersImg/46.jpg",
    47: "/charactersImg/47.jpg",
    48: "/charactersImg/48.jpg",
    49: "/charactersImg/49.jpg",
    50: "/charactersImg/50.jpg",
    51: "/charactersImg/51.jpg",
    52: "/charactersImg/52.jpg",
    53: "/charactersImg/53.jpg",
    54: "/charactersImg/54.jpg",
    55: "/charactersImg/55.jpg",
    56: "/charactersImg/56.jpg",
    57: "/charactersImg/57.jpg",
    58: "/charactersImg/58.jpg",
    59: "/charactersImg/59.jpg",
    60: "/charactersImg/60.jpg",
    61: "/charactersImg/61.jpg",
    62: "/charactersImg/62.jpg",
    63: "/charactersImg/63.jpg",
    64: "/charactersImg/64.jpg",
    65: "/charactersImg/65.jpg",
    66: "/charactersImg/66.jpg",
    67: "/charactersImg/67.jpg",
    68: "/charactersImg/68.jpg",
    69: "/charactersImg/69.jpg",
    70: "/charactersImg/70.jpg",
    71: "/charactersImg/71.jpg",
    72: "/charactersImg/72.jpg",
    73: "/charactersImg/73.jpg",
    74: "/charactersImg/74.jpg",
    75: "/charactersImg/75.jpg",
    76: "/charactersImg/76.jpg",
    77: "/charactersImg/77.jpg",
    78: "/charactersImg/78.jpg",
    79: "/charactersImg/79.jpg",
    80: "/charactersImg/80.jpg",
    81: "/charactersImg/81.jpg",
    82: "/charactersImg/82.jpg",
    83: "/charactersImg/83.jpg",
};

const CharacterCarousel = ({ characterIds, title }) => {
    const [characterNames, setCharacterNames] = useState({});

    useEffect(() => {
        const fetchCharacterNames = async () => {
            const names = {};
            for (const id of characterIds) {
                if (!characterNames[id]) {
                    const data = await fetchMovies(`people/${id}`);
                    if (data) {
                        names[id] = data.name;
                    }
                }
            }
            setCharacterNames((prev) => ({ ...prev, ...names }));
        };

        fetchCharacterNames();
    }, [characterIds]);

    return (
        <div className="carousel">
            <h2>{title}</h2>
            <div className="carousel-content">
                {characterIds.map((id) => (
                    <Link 
                        key={id} 
                        to={`/character/${id}`} 
                        state={{ imageUrl: CharacterImages[id] || "/placeholder.jpg" }}
                        className="character-card">
                        <img
                            src={CharacterImages[id] || "/placeholder.jpg"}
                            alt={`Character ${id}`}
                        />
                        <p>{characterNames[id] || "Loading..."}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CharacterCarousel;
