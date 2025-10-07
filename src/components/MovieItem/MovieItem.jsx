import { FaTrash } from 'react-icons/fa';
import styles from './MovieItem.module.css';

function MovieItem({ movie, onDelete }) {
    const formattedDate = new Date(movie.release_date).toLocaleDateString();

    return (
        <div className={styles.movieItem}>
            <h3 className={styles.heading}>{movie.title}</h3>
            <p className={styles.paragraph}>Release Date: {formattedDate}</p>
            <button className={`${styles.button} ${styles.deleteBtn}`} onClick={() => onDelete(movie.id)}><FaTrash /></button>
        </div>
    );
}

export default MovieItem;