//conexion api swapi movies
const BASE_URL = 'https://swapi.dev/api';

export const fetchMovies = async (endpoint, query='') => {
    const url = query 
    ? `${BASE_URL}/${endpoint}/?search=${query}` 
    : `${BASE_URL}/${endpoint}`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        return data;
    }
    catch(error){
        console.error('fetchMovies', error);
        return null;
    }
};
