export interface ITmdbAccountFull {
    id: number;
    name: string | null;
    username: string;
    include_adult: boolean;
    avatar?: {
        gravatar?: { hash: string | null };
        tmdb?: { avatar_path: string | null };
    };
}
