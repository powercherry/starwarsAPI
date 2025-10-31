import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import { fetchMovies } from "./api/swapi";
import FilmsGrid from "./components/FilmsGrid";
import MovieDetail from "./components/MovieDetail";
import CharacterDetail from "./components/CharacterDetail";
import './App.css';

function App() {
    const [allFilms, setAllFilms] = useState([]);

    useEffect(() => {
        const fetchAllFilms = async () => {
            const data = await fetchMovies("films");
            setAllFilms(data.results);
        };
        fetchAllFilms();
    }, []);

    return (
        <Router>
            <div className="App">
                <NavBar/>
                <Routes>
                    <Route path="/" element={<FilmsGrid films={allFilms} />}/>
                    <Route path="/movie/:id" element={<MovieDetail movies={allFilms}/>} />
                    <Route path="/character/:id" element={<CharacterDetail/>} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;