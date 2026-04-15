import { useState, useEffect } from 'react';
import CardMovie from '../components/CardMovie';
import useFetchWithLoader from '../hooks/FetchWithLoader';

export default function HomePage() {

    const api_server_url = 'http://localhost:3000/api/movies';
    const [movies, setMovies] = useState([]);
    const fetchWithLoader = useFetchWithLoader();
    // const [selectedMovieId, setSelectedMovieId] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await fetchWithLoader(api_server_url);
                const data = await response.json();
                setMovies(data);
            } catch (error) {
                console.error('Error fetching movies:', error);
            }
        };
        fetchMovies();
    }, []);


    // const selectedMovie = movies.find(movie => movie.id === selectedMovieId);

    return (
        <>
            <div>
                <h1>Home Page</h1>
                <div className="container">
                    <div className="row">
                        {movies.map((movie) => (
                            <div className="col-md-4" key={movie.id}>
                                <CardMovie movie={movie} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
