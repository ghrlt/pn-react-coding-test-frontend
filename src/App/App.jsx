import { useState, useEffect } from 'react';
import { fetchMovies, addMovie, deleteMovie } from '../services/api';
import MovieList from '../components/MovieList/MovieList';
import AddMovieForm from '../components/AddMovieForm/AddMovieForm';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from '../pages/Home/Home';
import AddMovie from '../pages/AddMovie/AddMovie';
import { FaHeart, FaPlus } from 'react-icons/fa';
import Navigation from '../components/Navigation/Navigation';
import styles from './App.module.css';

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const fetchedMovies = await fetchMovies();
        setMovies(fetchedMovies);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    };
    loadMovies();
  }, []);

  const handleAddMovie = async (movieData) => {
    try {
      const newMovie = await addMovie(movieData);
      setMovies((prevMovies) => [...prevMovies, newMovie]);
    } catch (error) {
      console.error('Error adding movie:', error);
    }
  };

  const handleDeleteMovie = async (id) => {
    try {
      await deleteMovie(id);
      setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error('Error deleting movie:', error);
    }
  };

  return (
    <BrowserRouter>
      <div className={styles.app}>
        <h1>Movie App</h1>
        <br />
        <Routes>
          <Route path="/" element={<Home movies={movies} onDelete={handleDeleteMovie} />} />
          <Route path="/add" element={<AddMovie onAdd={handleAddMovie} />} />
        </Routes>
        <Navigation />
      </div>
    </BrowserRouter>
  );
}

export default App;
