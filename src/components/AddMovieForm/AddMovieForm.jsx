import { useState } from 'react';
import styles from './AddMovieForm.module.css';

function AddMovieForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [releaseDate, setReleaseDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ title, release_date: releaseDate });
        setTitle('');
        setReleaseDate('');
    };

    return (
        <form className={styles.addMovieForm} onSubmit={handleSubmit}>
            <label className={styles.label} htmlFor="title">Movie Title</label>
            <input
                className={styles.input}
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <label className={styles.label} htmlFor="releaseDate">Release Date</label>
            <input
                className={styles.input}
                id="releaseDate"
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                required
            />
            <button className={styles.button} type="submit">Add Movie</button>
        </form>
    );
}

export default AddMovieForm;