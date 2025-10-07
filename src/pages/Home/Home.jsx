import MovieList from '../../components/MovieList/MovieList';

const Home = ({ movies, onDelete }) => {
    return <MovieList movies={movies} onDelete={onDelete} />;
};

export default Home;