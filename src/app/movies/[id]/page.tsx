import {fetchMovieDetails, fetchMovieImages, fetchMovieVideos} from "@/services/tmdb.service";
import {IMovieDetails} from "@/models/movies/IMovieDetails";
import {IMovieImages} from "@/models/movies/IMovieImages";
import {IMovieVideos} from "@/models/movies/IMovieVideos";
import styles from "@/css_modules/pages_css_modules/MovieDetailsPage.module.css";
import PosterPreview from "@/components/PosterPreview";
import MovieInfo from "@/components/MovieInfo";
import Image from "next/image";

type MovieDetailsPageProps = {
    params: Promise<{ id: string }>;
};
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function MovieDetailsPage({params}: MovieDetailsPageProps) {
    const par = await params;
    const movieId = Number(par.id);

    const movie: IMovieDetails = await fetchMovieDetails(movieId);
    const images: IMovieImages = await fetchMovieImages(movieId);
    const videos: IMovieVideos = await fetchMovieVideos(movieId);

    const backgroundUrl = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : movie.poster_path
            ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
            : "";

    return (
        <div
            className={styles.page}
            style={{
                backgroundImage: backgroundUrl
                    ? `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.7)), url(${backgroundUrl})`
                    : undefined,
            }}
        >
            {/* Header: постер + MovieInfo */}
            <div className={styles.headerSection}>
                <div className={styles.posterBlock}>
                    <PosterPreview
                        posterPath={movie.poster_path}
                        title={movie.title}
                        tmdbSize="w500"
                        width={500}
                        height={750}
                        className={styles.poster}
                        fallbackClassName={styles.noPoster}
                        priority
                    />
                </div>
                <MovieInfo movie={movie}/>
            </div>

            {videos.results.length > 0 && (
                <div className={styles.section}>
                    <h2>Videos</h2>
                    <div className={styles.carousel}>
                        {videos.results
                            .filter(video => video.site === "YouTube")
                            .map(video => (
                                <div className={styles.videoWrapper} key={video.id}>
                                    <iframe
                                        src={`https://www.youtube.com/embed/${video.key}`}
                                        title={video.name}
                                        allowFullScreen
                                    />
                                </div>
                            ))}
                    </div>
                </div>
            )}

            {images.backdrops.length > 0 && (() => {
                const seen = new Set<string>();
                const uniqueBackdrops = images.backdrops.filter(b => {
                    if (!b?.file_path) return false;
                    if (seen.has(b.file_path)) return false;
                    seen.add(b.file_path);
                    return true;
                });

                return (
                    <div className={styles.section}>
                        <h2>Images</h2>
                        <div className={styles.carousel}>
                            {uniqueBackdrops.map((img, idx) => (
                                <div
                                    key={`${img.file_path}-${idx}`}
                                    className={styles.imageWrapper}
                                >
                                    <Image
                                        src={`https://image.tmdb.org/t/p/w500${img.file_path}`}
                                        alt={`Backdrop ${idx + 1}`}
                                        width={300}
                                        height={170}
                                        className={styles.image}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}
