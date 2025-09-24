import Link from "next/link";
import Image from "next/image";
import styles from "@/css_modules/pages_css_modules/ActorsByMovieIDPage.module.css";
import poster from "@/css_modules/components_css_modules/PosterPreview.module.css";
import { fetchMovieWithCredits, sortCastByOrder, tmdbImageUrl } from "@/services/tmdb.service";

type PageProps = { params: Promise<{ id: string }> };

export default async function ActorsByFilmIDPage({ params }: PageProps) {
    const { id } = await params;
    try {
        const movie = await fetchMovieWithCredits(id, { fresh: true }); // аналог cache: "no-store"

        const cast = sortCastByOrder(movie.credits?.cast ?? []);

        return (
            <div className={styles.pageWrapper}>
                <div className={styles.header}>
                    <Link href={`/movies/${movie.id}`} className={styles.backLink}>← Back to movie</Link>
                    <h1 className={styles.title}>Cast of {movie.title}</h1>
                </div>

                {cast.length === 0 ? (
                    <p>No cast data.</p>
                ) : (
                    <ul className={styles.moviesGrid}>
                        {cast.map(actor => (
                            <li key={actor.id} className={styles.posterItem}>
                                <div className={styles.card}>
                                    {actor.profile_path ? (
                                        <div style={{ position: "relative", width: "200px", height: "300px" }}>
                                            <Image
                                                src={tmdbImageUrl(actor.profile_path, "w342")}
                                                alt={`${actor.name} — portrait`}
                                                fill
                                                sizes="200px"
                                                className={`${poster.poster} ${styles.actorPhoto}`}
                                                priority={false}
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className={poster.fallback}
                                            aria-label={`${actor.name} — photo missing`}
                                            title="No Photo"
                                        >
                                            No Photo
                                        </div>
                                    )}

                                    <div className={styles.caption}>
                                        <div className={styles.name}>{actor.name}</div>
                                        {actor.character && <div className={styles.role}>as {actor.character}</div>}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    } catch {
        return (
            <div className={styles.pageWrapper}>
                <div className={styles.header}>
                    <Link href={`/movies/${id}`} className={styles.backLink}>← Back to movie</Link>
                    <h1 className={styles.title}>Cast</h1>
                </div>
                <p>Failed to load actors.</p>
            </div>
        );
    }
}
