// services/tmdb.service.ts
import type { IFetchMoviesResponse } from "@/models/movies/IFetchMoviesResponse";
import type { IMovieVideos } from "@/models/movies/IMovieVideos";
import type { IMovieDetails } from "@/models/movies/IMovieDetails";
import type { IMovieImages } from "@/models/movies/IMovieImages";
import type { IMovieWithCredits } from "@/models/movies/IMovieWithCredits";
import { IPagedResponse } from "@/models/user/IPagedResponse";
import { ITmdbAccountFull } from "@/models/user/ITmdbAccountFull";
import { ITmdbMovie } from "@/models/user/ITmdbMovie";
import { TmdbMovieAccountStates } from "@/models/user/TmdbMovieAccountStates";

const BASE_URL = process.env.TMDB_BASE_URL ?? "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY; // v3
const ACCESS_TOKEN = process.env.TMDB_API_READ_ACCESS_TOKEN; // v4 Bearer

// ---- Загальні утиліти -------------------------------------------------------
function buildUrl(
    path: string,
    params?: Record<string, string | number | undefined | null>
) {
    const url = new URL(path.startsWith("http") ? path : `${BASE_URL}${path}`);
    if (params) {
        Object.entries(params).forEach(([k, v]) => {
            if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
        });
    }
    // якщо немає v4 токена, підклеюємо v3 api_key як параметр
    if (!ACCESS_TOKEN && API_KEY && !url.searchParams.has("api_key")) {
        url.searchParams.set("api_key", API_KEY);
    }
    return url.toString();
}

function authHeaders(): HeadersInit {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (ACCESS_TOKEN) headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
    return headers;
}

async function getJSON<T>(
    input: string,
    options?: { revalidate?: number; cacheMode?: RequestCache }
): Promise<T> {
    const res = await fetch(input, {
        headers: authHeaders(),
        // Якщо треба «свіже» — cache: "no-store", інакше revalidate
        cache: options?.cacheMode ?? "force-cache",
        next: options?.revalidate ? { revalidate: options.revalidate } : undefined,
    });

    if (!res.ok) {
        let body = "";
        try {
            body = await res.text();
        } catch {}
        console.error("TMDb fetch failed", { url: input, status: res.status, body });
        throw new Error(`TMDb request failed: ${res.status}`);
    }
    return res.json();
}

// ---- Публічні функції сервісу -------------------
export async function getGuestSession() {
    const url = buildUrl(`/authentication/guest_session/new`);
    return getJSON<{ success: boolean; guest_session_id: string; expires_at: string }>(url, {
        revalidate: 0,
        cacheMode: "no-store",
    });
}

export async function fetchMovies(args: {
    page?: number;
    query?: string;
    genreId?: number;
}): Promise<IFetchMoviesResponse> {
    const { page = 1, query, genreId } = args;

    if (query && query.trim() !== "") {
        const url = buildUrl(`/search/movie`, {
            language: "en-US",
            page,
            query,
        });
        const data = await getJSON<IFetchMoviesResponse>(url, { revalidate: 86400 });
        return genreId
            ? { ...data, results: data.results.filter((m) => m.genre_ids.includes(genreId)) }
            : data;
    }

    const url = buildUrl(`/discover/movie`, {
        language: "en-US",
        page,
        with_genres: genreId ?? undefined,
    });
    return getJSON<IFetchMoviesResponse>(url, { revalidate: 86400 });
}

export async function fetchMovieDetails(movieId: number): Promise<IMovieDetails> {
    const url = buildUrl(`/movie/${movieId}`, { language: "en-US" });
    return getJSON<IMovieDetails>(url, { revalidate: 86400 });
}

export async function fetchMovieImages(movieId: number): Promise<IMovieImages> {
    const url = buildUrl(`/movie/${movieId}/images`);
    return getJSON<IMovieImages>(url, { revalidate: 86400 });
}

export async function fetchMovieVideos(movieId: number): Promise<IMovieVideos> {
    const url = buildUrl(`/movie/${movieId}/videos`);
    return getJSON<IMovieVideos>(url, { revalidate: 86400 });
}

export async function fetchGenres(): Promise<{ id: number; name: string }[]> {
    const url = buildUrl(`/genre/movie/list`, { language: "en" });
    const data = await getJSON<{ genres: { id: number; name: string }[] }>(url, { revalidate: 86400 });
    return data.genres;
}

// --- деталі фільму + кредити -----------------------
export async function fetchMovieWithCredits(
    id: string | number,
    opts?: { language?: string; fresh?: boolean }
): Promise<IMovieWithCredits> {
    const url = buildUrl(`/movie/${id}`, {
        language: opts?.language ?? "en-US",
        append_to_response: "credits",
    });

    return getJSON<IMovieWithCredits>(url, {
        revalidate: opts?.fresh ? 0 : 3600,
        cacheMode: opts?.fresh ? "no-store" : "force-cache",
    });
}

// ---- Дрібні утиліти для UI ----------------------
export function tmdbImageUrl(
    path: string,
    size: "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "original" = "w342"
) {
    return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function sortCastByOrder<T extends { order?: number }>(cast: T[]): T[] {
    return cast.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

// --- Account & Lists (TMDb v3) ----------------------------------------------
// Працює і з v4-токеном (через заголовки), і з v3 api_key, але session_id ОБОВʼЯЗКОВО в query
export async function getTmdbAccount(sessionId: string): Promise<ITmdbAccountFull> {
    const url = buildUrl(`/account`, { session_id: sessionId, language: "en-US" });
    return getJSON<ITmdbAccountFull>(url, { revalidate: 0, cacheMode: "no-store" });
}

export async function getRated(
    accountId: number,
    sessionId: string
): Promise<IPagedResponse<ITmdbMovie>> {
    const url = buildUrl(`/account/${accountId}/rated/movies`, {
        session_id: sessionId,
        sort_by: "created_at.desc",
        page: 1,
        language: "en-US",
    });
    return getJSON<IPagedResponse<ITmdbMovie>>(url, { revalidate: 0, cacheMode: "no-store" });
}

//==== повертає стейт по муві для юзера або гостя, працює з session_id або guest_session_id ==============
export async function fetchMovieAccountStates(
    movieId: number,
    session: { user?: string | null; guest?: string | null }
) {
    const haveUser = Boolean(session.user);
    const haveGuest = Boolean(session.guest);

    if (!haveUser && !haveGuest) {
        throw new Error("fetchMovieAccountStates: missing session (user/guest)");
    }
    if (haveUser && haveGuest) {
        throw new Error("fetchMovieAccountStates: both user and guest provided!");
    }

    const params: Record<string, string> = haveUser
        ? { session_id: session.user! }
        : { guest_session_id: session.guest! };

    const url = buildUrl(`/movie/${movieId}/account_states`, params);
    return getJSON<TmdbMovieAccountStates>(url, { revalidate: 0, cacheMode: "no-store" });
}

//==== удалить рейтинг фильма (user session ИЛИ guest session) ==================
export async function deleteMovieRating(
    movieId: number,
    session: { user?: string | null; guest?: string | null }
): Promise<void> {
    const params: Record<string, string> = {};
    if (session.user) params.session_id = session.user;
    else if (session.guest) params.guest_session_id = session.guest;
    else return; // нет сессии — нечего отправлять

    const url = buildUrl(`/movie/${movieId}/rating`, params);

    const res = await fetch(url, {
        method: "DELETE",
        headers: authHeaders(),
        cache: "no-store",
    });

    if (!res.ok) {
        let body = "";
        try {
            body = await res.text();
        } catch {}
        console.error("TMDb delete rating failed", { url, status: res.status, body });
        throw new Error(`TMDb delete rating failed: ${res.status}`);
    }
}
