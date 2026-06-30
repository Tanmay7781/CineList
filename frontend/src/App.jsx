import React, { useState } from "react";
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Movie from './Movie.jsx';
import Input from "./Input.jsx";

function App() {
  const [movie, setMovie] = useState([]);

  function addMovie(newMovie) {
    setMovie((prevItem) => {
      return [...prevItem, newMovie];
    });
  }

  function deleteMovie(id) {
    setMovie((prevItem) => {
      return prevItem.filter((movie, index) => {
        return id != index;
      });
    })
  }

  return <div className="container">
    <Header />
    <Input onAddMovie={addMovie} />
    <Movie onDeleteMovie={deleteMovie} movies={movie} />
    <Footer />
  </div>;
}

export default App;