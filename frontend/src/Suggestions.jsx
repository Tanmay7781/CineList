import React from "react";
import './Suggestions.css';
import noposter from "./assets/noposter.png";

function Suggestions(props) {

    return (
        <div className="suggestions">
            {props.suggestions.map((movie) => {

                return (

                    <div key={movie.id} className="suggestion-item" onClick={() => props.onSelectMovie(movie)}>
                        <img
                            className="suggestion-poster"
                            src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : noposter}
                            alt={movie.title}
                        />

                        <div className="suggestion-details">
                            <div className="suggestion-title">
                                {movie.title}
                            </div>

                            <div className="suggestion-meta">
                                <span className="suggestion-rating">
                                    ⭐ {movie.vote_average.toFixed(1)}
                                </span>

                                <span className="suggestion-year">
                                    📅 {new Date(movie.release_date).getFullYear()}
                                </span>
                            </div>
                        </div>

                    </div>
                );

            })}
        </div>
    );

}

export default Suggestions;

