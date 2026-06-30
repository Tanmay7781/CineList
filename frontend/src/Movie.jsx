import React from "react";

function Movie(props){

    function handleClick(index){
        console.log(index);
        props.onDeleteMovie(index);
    }
    
    return ((props.movies.length===0)?(<p className="no-movies">No Movies added yet</p>):(<div>
        <h1>My Watchlist</h1>
        <ul>
            {props.movies.map((movie,index)=>{
                return <div className="movie-item">
                    <li>{movie}</li>
                    <button onClick={()=>handleClick(index)} className="delete-btn">Delete</button>
                    </div>
            })}
        </ul>
    </div>));
}

export default Movie;