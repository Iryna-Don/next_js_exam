import type {Metadata} from "next";
import {fetchMovies, fetchGenres} from "@/services/tmdb.service";
import type {IMovie} from "@/models/movies/IMovie";
import PaginationControls from "@/components/PaginationControls";
import styles from "@/css_modules/pages_css_modules/MoviesListPage.module.css";
import GenreFilter from "@/components/GenreFilter";
import SearchForm from "@/components/SearchForm";
import MoviesListCards from "@/components/MoviesListCards";

const first = (v: string | string[] | undefined): string | undefined =>
    Array.isArray(v) ? v[0] : v;

type MoviesListProps = {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// === metadata =================
export async function generateMetadata(
    {searchParams}: MoviesListProps
): Promise<Metadata> {
    const sp = await searchParams;

    const currentPage = Number(first(sp.page)) || 1;
    const query = first(sp.query) ?? "";
    const genreId = first(sp.genre) ? Number(first(sp.genre)) : undefined;

    let genreName: string | undefined;
    if (genreId) {
        try {
            const genres = await fetchGenres();
            genreName = genres.find((g) => g.id === genreId)?.name;
        } catch {
            genreName = `Genre ${genreId}`;
        }
    }

    const title = query
        ? `Search results for "${query}" (page ${currentPage})`
        : genreName
            ? `${genreName} Movies (page ${currentPage})`
            : `All Movies (page ${currentPage})`;

    return {
        title,
        description: title,
    };
}

// ==================== page ===========================
export default async function MoviesListPage({searchParams}: MoviesListProps) {
    const sp = await searchParams;

    const currentPage = Number(first(sp.page)) || 1;
    const query = first(sp.query) ?? "";
    const genreId = first(sp.genre) ? Number(first(sp.genre)) : undefined;

    const [moviesData, genres] = await Promise.all([
        fetchMovies({query, genreId, page: currentPage}),
        fetchGenres(),
    ]);

    const movies: IMovie[] = Array.isArray(moviesData)
        ? moviesData
        : moviesData.results;

    return (
        <div className={styles.pageWrapper}>
            <SearchForm defaultQuery={query}/>
            <GenreFilter genres={genres} selectedGenre={genreId}/>

            {moviesData.results.length > 0 && moviesData.total_pages > 1 && (
                <PaginationControls
                    currentPage={currentPage}
                    totalPages={moviesData.total_pages}
                />
            )}

            <MoviesListCards movies={movies} className={styles.moviesGrid}/>

            {moviesData.results.length > 0 && moviesData.total_pages > 1 && (
                <PaginationControls
                    currentPage={currentPage}
                    totalPages={moviesData.total_pages}
                />
            )}
        </div>
    );
}
