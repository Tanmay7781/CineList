import React from "react";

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
                    <li>{movie.title}</li>
                    <button onClick={()=>handleClick(movie.id)} className="delete-btn">Delete</button>
                    </div>
            })}
        </ul>
    </div>));
}

export default Movie;