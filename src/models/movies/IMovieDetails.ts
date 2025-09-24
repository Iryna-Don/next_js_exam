export interface IMovieDetails {
    id: number;
    title: string;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
    runtime: number;
    status: string;
    genres: { id: number; name: string }[];

    popularity: number;
    budget: number;
    revenue: number;
    homepage: string | null;
    imdb_id: string | null;

    production_companies: {
        id: number;
        name: string;
        logo_path: string | null;
        origin_country: string;
    }[];

    production_countries: {
        iso_3166_1: string;
        name: string;
    }[];
}
