import React from "react";
import noposter from "./assets/noposter.png";

function Movie(props){

    function handleClick(id){
        console.log(id);
        props.onDeleteMovie(id);
    }
    
    
    return ((props.movies.length===0)?(<p className="no-movies">No Movies added yet</p>):(<div>
        <h1>My Watchlist</h1>
        <ul>
            {props.movies.map((movie)=>{
                return <div className="movie-item">
                    <img 
                        className = "movie-poster" 
                        src={movie.poster_path?`https://image.tmdb.org/t/p/w500${movie.poster_path}`:noposter} 
                        alt = {movie.title} 
                    />

                    <div className="movie-info">
                        <h2 className="movie-title">{movie.title}</h2>

                        <div className="movie-meta">
                            <span className="movie-rating">
                                ⭐{movie.vote_average}
                            </span>

                            <span className="movie-date">
                                📅 {new Date(movie.release_date).getFullYear()}
                            </span>
                        </div>

                        <p className="movie-overview">
                            {movie.overview}
                        </p>

                        <button 
                        onClick={()=>handleClick(movie.id)} 
                        className="delete-btn">
                            Delete
                        </button>

                    </div>
                    
                    
                    </div>
            })}
        </ul>
    </div>));
}

export default Movie;