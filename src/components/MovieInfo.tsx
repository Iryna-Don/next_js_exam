import React from "react";
import { IMovieDetails } from "@/models/movies/IMovieDetails";
import styles from "@/css_modules/components_css_modules/MovieInfo.module.css";
import StarRating from "@/components/StarRating";
import GenreButton from "@/components/GenreButton";
import Link from "next/link";
import { cookies } from "next/headers";
import { fetchMovieAccountStates } from "@/services/tmdb.service";
import { removeRatingAction } from "@/server_actions/removeRatingAction";
import { getActiveIdentity, type Identity } from "@/services/identity";
import Image from "next/image";

type MovieInfoProps = { movie: IMovieDetails };

function isUser(me: Identity): me is Extract<Identity, { kind: "user" }> {
    return me.kind === "user";
}
function isGuest(me: Identity): me is Extract<Identity, { kind: "guest" }> {
    return me.kind === "guest";
}

const MovieInfo = async ({ movie }: MovieInfoProps) => {
    const me = await getActiveIdentity();
    const cookieStore = await cookies();

    // швидка кука
    let localUserRating: number | null = null;
    const localKey =
        isUser(me) ? `movie_rating_user_${movie.id}` :
            isGuest(me) ? `movie_rating_guest_${movie.id}` :
                null;

    if (localKey) {
        const ck = cookieStore.get(localKey);
        localUserRating = ck ? Number(ck.value) : null;
    }

    // TMDB account_states — тільки для юзеру
    let tmdbAccountRating: number | null = null;
    if (isUser(me)) {
        const st = await fetchMovieAccountStates(movie.id, { user: me.sessionId });
        tmdbAccountRating =
            st?.rated && typeof st.rated === "object" ? st.rated.value : null;
    }

    return (
        <div className={styles.detailsBlock}>
            <div className={styles.header}>
                <h1 className={styles.title}>{movie.title}</h1>
                <Link href={`/movies/${movie.id}/actors`} className={styles.actorsButton}>
                    View Cast
                </Link>
            </div>

            {movie.genres?.length ? (
                <div className={styles.genresWrap}>
                    {movie.genres.map((g) => (
                        <GenreButton key={g.id} id={g.id} name={g.name} asLabel />
                    ))}
                </div>
            ) : (
                <p><strong>Genres:</strong> —</p>
            )}

            <p><strong>Movie ID:</strong> {movie.id}</p>
            <p><strong>Release Date:</strong> {movie.release_date}</p>
            <p><strong>Status:</strong> {movie.status}</p>
            <p><strong>Runtime:</strong> {movie.runtime} min</p>

            <div className={styles.starBlock}>
                <StarRating
                    movieId={movie.id}
                    tmdbRating={movie.vote_average}
                    userRating={localUserRating}
                    existingAccountRating={tmdbAccountRating}
                />

                {(localUserRating !== null || tmdbAccountRating !== null) && (
                    <form action={removeRatingAction}>
                        <input type="hidden" name="movieId" value={movie.id} />
                        <button
                            type="submit"
                            className={styles.clearRatingButton}
                            aria-label="Remove my rating"
                        >
                            Remove Rating
                        </button>
                    </form>
                )}
            </div>

            <p><strong>Popularity:</strong> {movie.popularity}</p>
            <p><strong>Budget:</strong> {movie.budget.toLocaleString()} $</p>
            <p><strong>Revenue:</strong> {movie.revenue.toLocaleString()} $</p>

            {movie.homepage && (
                <p>
                    <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
                        Visit Movie Homepage
                    </a>
                </p>
            )}

            {movie.imdb_id && (
                <p>
                    <a
                        href={`https://www.imdb.com/title/${movie.imdb_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on IMDb
                    </a>
                </p>
            )}

            {movie.overview && (
                <p className={styles.overview}>
                    <strong>Overview:</strong> {movie.overview}
                </p>
            )}

            {movie.production_companies?.length > 0 && (
                <>
                    <p><strong>Production companies:</strong></p>
                    <div className={styles.companiesGrid}>
                        {movie.production_companies.map((company) => (
                            <div key={company.id} className={styles.company}>
                                {company.logo_path ? (
                                    <Image
                                        src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                                        alt={company.name}
                                        width={120}
                                        height={60}
                                        className={styles.companyLogo}
                                        style={{ objectFit: "contain" }}
                                    />
                                ) : (
                                    <div>{company.name}</div>
                                )}
                            </div>
                        ))}
                    </div>
                </>
            )}

            {movie.production_countries?.length > 0 && (
                <p>
                    <strong>Production countries:</strong>{" "}
                    {movie.production_countries.map((c) => c.name).join(", ")}
                </p>
            )}
        </div>
    );
};

export default MovieInfo;
