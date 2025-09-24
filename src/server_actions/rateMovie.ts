'use server';
import { headers as nextHeaders, cookies } from 'next/headers';
import { getActiveIdentity } from "@/services/identity";
import {ITmdbError} from "@/models/error/ITmdbError";

const API_KEY = process.env.TMDB_API_KEY!;
const BASE_URL = process.env.TMDB_BASE_URL!;

export async function rateMovieAction(input: { movieId: number; rating: number }) {
    const { movieId, rating } = input;
    if (!movieId || rating < 1 || rating > 10) {
        return { success: false, error: 'Invalid payload', status: 400 };
    }

    const me = await getActiveIdentity();
    if (me.kind === 'none') return { success: false, error: 'No session found', status: 401 };

    const c = await cookies();
    const https = (await nextHeaders()).get('x-forwarded-proto') === 'https';
    const key = me.kind === 'user' ? `movie_rating_user_${movieId}` : `movie_rating_guest_${movieId}`;

    if (me.kind === 'guest') {
        // для гостя тільки кука без TMDB
        c.set(key, String(rating), {
            httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 30, sameSite: 'lax', secure: Boolean(https)
        });
        return { success: true, rating, source: 'local' as const };
    }

    // для юзера в TMDB та кука для швидкого UI
    const url = new URL(`${BASE_URL}/movie/${movieId}/rating`);
    url.searchParams.set('api_key', API_KEY);
    url.searchParams.set('session_id', me.sessionId);

    const res = await fetch(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=utf-8', Accept: 'application/json' },
        body: JSON.stringify({ value: rating }),
        cache: 'no-store',
    });

    if (!res.ok) {
        let parsed: unknown = null;
        try {
            parsed = await res.json();
        } catch {
        }

        let tmdbErr: ITmdbError | null = null;
        if (
            parsed &&
            typeof parsed === "object" &&
            "status_code" in parsed &&
            "status_message" in parsed
        ) {
            tmdbErr = parsed as ITmdbError;
        }

        return {
            success: false,
            error: tmdbErr?.status_message ?? "TMDB request failed",
            status: res.status,
        };
    }

    c.set(key, String(rating), {
        httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 30, sameSite: 'lax', secure: Boolean(https)
    });

    return { success: true, rating, source: 'tmdb' as const };
}
