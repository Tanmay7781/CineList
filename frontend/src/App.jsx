import React, { useEffect, useState } from "react";
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Movie from './Movie.jsx';
import Input from "./Input.jsx";

function App() {
  const [movie, setMovie] = useState([]);

  async function fetchMovies() {
    try {
      const response = await fetch("http://localhost:3000/movies");
      const data = await response.json();
      setMovie(data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, []);

  async function addMovie(newMovie) {
    const response = await fetch("http://localhost:3000/movies",{
      method:"POST",
      headers:{
        "Content-Type" : "application/json"
      },
      body: JSON.stringify({
        title: newMovie
      })
    });

    await fetchMovies();
  }

  async function deleteMovie(id) {
    await fetch(`http://localhost:3000/movies/${id}`,{
      method: "DELETE"
    });
    await fetchMovies();
  }

  return <div className="container">
    <Header />
    <Input onAddMovie={addMovie} />
    <Movie onDeleteMovie={deleteMovie} movies={movie} />
    <Footer />
  </div>;
}

export default App;