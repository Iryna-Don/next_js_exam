import {IMovie} from "@/models/movies/IMovie";

export interface IFetchMoviesResponse {
    page: number;
    results: IMovie[];
    total_pages: number;
    total_results: number;
}
