import MovieItem from '../MovieItem/MovieItem';
import styles from './MovieList.module.css';

function MovieList({ movies, onDelete }) {
    return (
        <div className={styles.movieList}>
            {movies.map((movie) => (
                <MovieItem key={movie.id} movie={movie} onDelete={onDelete} />
            ))}
        </div>
    );
}

export default MovieList;