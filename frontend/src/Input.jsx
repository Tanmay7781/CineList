import React, { useState, useEffect } from "react";
import Suggestions from "./Suggestions.jsx";
import './Input.css';

function Input(props) {
    const [searchText, setSearchText] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [selectedMovie,setSelectedMovie] = useState(null);

    function handleChange(event) {
        setSearchText(event.target.value);
        setSelectedMovie(null);
    }

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (searchText.trim() === "") {
                setSuggestions([]);
                return;
            }

            if(selectedMovie!==null){
                return;
            }

            const response = await fetch(`${import.meta.env.VITE_API_URL}/search?query=${encodeURIComponent(searchText)}`);

            if (!response.ok) {
                return;
            }

            const data = await response.json();
            setSuggestions(data.slice(0,8));

        }, 300);

        return (() => {
            clearTimeout(timer);
        });

    }, [searchText]);

    function handleSelectMovie(movie){
        setSelectedMovie(movie);
        setSearchText(movie.title);
        setSuggestions([]);
    }

    function onSubmit() {

        if (searchText.trim() === "" || selectedMovie===null) {
            alert("Please select a movie from the suggestions.");
            return;
        }
        { props.onAddMovie(selectedMovie) };

        setSearchText("");
    }

    return (
        <div className="search-container">
            <div className="Input">
                <input
                    type="text"
                    placeholder="Enter movie name"
                    onChange={handleChange}
                    value={searchText}
                />

                <button
                    onClick={onSubmit}>
                    Add Movie
                </button>
            
            </div>

            <Suggestions 
                suggestions={suggestions}
                onSelectMovie = {handleSelectMovie} 
            />
        </div>
    );
}

export default Input;