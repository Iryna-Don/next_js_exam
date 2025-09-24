import Link from "next/link";
import { IMovie } from "@/models/movies/IMovie";
import styles from "@/css_modules/components_css_modules/MovieCard.module.css";
import PosterPreview from "@/components/PosterPreview";

type MovieCardProps = {
    movie: IMovie;
};

export default function MovieCard({ movie }: MovieCardProps) {
    return (
        <Link href={`/movies/${movie.id}`} className={styles.card}>
            <PosterPreview
                posterPath={movie.poster_path}
                title={movie.title}
                tmdbSize="w780"
                width={250}
                height={375}
                className={styles.poster}
                fallbackClassName={styles.noImage}
            />

            <h3 className={styles.title}>{movie.title}</h3>

            <p className={styles.info}>
                ⭐ {movie.vote_average} | {movie.release_date}
            </p>
        </Link>
    );
}
