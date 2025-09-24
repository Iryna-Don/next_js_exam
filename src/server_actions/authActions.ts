'use server';

import {cookies} from 'next/headers';
import {getGuestSession} from '@/services/tmdb.service';

import {IResponseGetGuestSession} from "@/models/auth/IResponseGetGuestSession";
import {IStoredGuestSession} from "@/models/auth/IStoredGuestSession";
import {ISessionResponse} from "@/models/auth/ISessionResponse";
import {IRequestTokenResponse} from "@/models/auth/IRequestTokenResponse";
import {redirect} from "next/navigation";

// ======== Знищення сесійних cookies =========
export async function clearAllSessionCookies() {
    const cookieStore = await cookies();
    cookieStore.delete('guest_session');       // гостьова сесія TMDB
    cookieStore.delete('tmdb_session');        // сесія юзера з логіном TMDB
    cookieStore.delete('tmdb_request_token');  // тимчасовий request_token
    cookieStore.delete('whoAmI');              // мітка дієвої особи
}

// ========== вхід у якості Гостя ========
export const loginAsGuest = async (): Promise<IResponseGetGuestSession> => {
    const cookieStore = await cookies();

    await clearAllSessionCookies();

    const session = await getGuestSession();

    const cookiePayload: IStoredGuestSession = {
        guest_session_id: session.guest_session_id,
        expires_at: session.expires_at,
    };

    cookieStore.set('guest_session', JSON.stringify(cookiePayload), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    });

    // мітка дієвої особи як guest
    cookieStore.set('whoAmI', 'guest', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    });

    return session;
};

// ====== авторизація TMDB: отримання токену ==========
export const startTMDBAuth = async (): Promise<IRequestTokenResponse> => {
    const cookieStore = await cookies();

    await clearAllSessionCookies();

    const apiKey = process.env.TMDB_API_KEY;

    const res = await fetch(
        `https://api.themoviedb.org/3/authentication/token/new?api_key=${apiKey}`
    );
    const data: IRequestTokenResponse = await res.json();

    if (!data.success) {
        return {
            success: false,
            status_message: data.status_message,
            status_code: data.status_code,
        };
    }

    const cookiePayload = {
        request_token: data.request_token,
        expires_at: data.expires_at,
    };

    cookieStore.set('tmdb_request_token', JSON.stringify(cookiePayload), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60, // 1 година
    });

    return {
        success: true,
        request_token: data.request_token,
        expires_at: data.expires_at,
    };
};

// ========= завершення авторизації TMDB (створення session_id) =========
export const createTMDBSession = async (request_token: string): Promise<ISessionResponse> => {
    const cookieStore = await cookies();
    const apiKey = process.env.TMDB_API_KEY;

    const res = await fetch(
        `https://api.themoviedb.org/3/authentication/session/new?api_key=${apiKey}`,
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({request_token}),
        }
    );

    const data = await res.json();

    if (!data.success) {
        return {
            success: false,
            status_message: data.status_message,
            status_code: data.status_code,
        };
    }

    // після успішного логіну — повна очищення, щоб не лишалася guest_session
    await clearAllSessionCookies();

    cookieStore.set('tmdb_session', data.session_id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    });

    // мітка дієвої особи як user
    cookieStore.set('whoAmI', 'user', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    });

    return {
        success: true,
        session_id: data.session_id,
    };
};

// ======= вихід з redirect =======
export async function logout() {
    await clearAllSessionCookies();
    redirect('/auth');
}
