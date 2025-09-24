export interface IMovieVideos {
    id: number;
    results: {
        id: string;
        key: string;
        name: string;
        site: string;
        type: string;
    }[];
}
