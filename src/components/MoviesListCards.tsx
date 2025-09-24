import MovieCard from './MovieCard';
import { IMovie } from '@/models/movies/IMovie';
import styles from "@/css_modules/components_css_modules/GuestWelcome.module.css";


type MovieListProps = {
    movies: IMovie[];
    className?: string;
};

export default function MoviesListCards({ movies, className = '' }: MovieListProps) {
    if (movies.length === 0) return (
        <div className={styles.guestBox}>
            <h1 className={styles.title}>Sorry 😔</h1>
            <h2 className={styles.lead}>
                Unfortunately, we couldn’t find this movie in our list.
                Please try another search or choose a different genre.
            </h2>
        </div>
    );
    return (
        <div className={className}>
            {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}
