export const COOKIE = {
    tmdb: 'tmdb_session',
    guest: 'guest_session',
} as const;

export type SessionState = {
    tmdb: boolean;
    guest: boolean;
    loggedIn: boolean;
};

export function getSessionState(
    getCookie: (name: string) => string | undefined
): SessionState {
    const tmdb = !!getCookie(COOKIE.tmdb);
    const guest = !!getCookie(COOKIE.guest);
    return { tmdb, guest, loggedIn: tmdb || guest };
}
