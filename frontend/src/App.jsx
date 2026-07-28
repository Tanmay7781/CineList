import React, { useEffect, useState } from "react";
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Movie from './Movie.jsx';
import Input from "./Input.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";

function App() {
  const [movie, setMovie] = useState([]);
  const [loggedIn, setLoggedIn] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    async function checkLogin() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/status`, {
          credentials: "include"
        });

        if (response.ok) {
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
        }
      } catch (err) {
        console.log(err);
        setLoggedIn(false);
      }
    }

    checkLogin();
  }, []);

  async function handleLogout() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/logout`, {
        method: "POST",
        credentials: "include"
      });

      if (response.ok) {
        setLoggedIn(false);
        setMovie([]);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function fetchMovies() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/movies`, {
        credentials: "include"
      });
      const data = await response.json();
      if (response.ok) {
        setMovie(data);
      } else {
        setMovie([]);
        console.log(data.message);
      }
    } catch (err) {
      console.log(err);
      setMovie([]);
    }
  }

  useEffect(() => {
    if (loggedIn) {
      fetchMovies();
    }

  }, [loggedIn]);

  async function addMovie(newMovie) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/movies`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(newMovie)
    });

    if (!response.ok) {
      const data = await response.json();
      alert(data.message);
      return;
    }


    await fetchMovies();
  }

  async function deleteMovie(id) {
    await fetch(`${import.meta.env.VITE_API_URL}/movies/${id}`, {
      method: "DELETE",
      credentials: "include"
    });

    await fetchMovies();
  }

  if (loggedIn === null) {
    return <p>Loading...</p>;
  }

  if (!loggedIn) {
    return showRegister ? <Register setShowRegister={setShowRegister} /> : <Login setLoggedIn={setLoggedIn} setShowRegister={setShowRegister} />;
  }

  return (
    <div className="app-wrapper">
      <div className="container">
        <Header handleLogout={handleLogout} />
        <Input onAddMovie={addMovie} />
        <Movie onDeleteMovie={deleteMovie} movies={movie} />
        <Footer />
      </div>
    </div >);
}

export default App;