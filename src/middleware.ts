import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // дозвіл callback від TMDB
    if (pathname.startsWith('/callback')) return NextResponse.next();

    const tmdb = req.cookies.get('tmdb_session')?.value ?? null;
    const guest = req.cookies.get('guest_session')?.value ?? null;
    const whoAmI = req.cookies.get('whoAmI')?.value as 'user' | 'guest' | undefined;

    if (tmdb && guest) {
        const res = NextResponse.next();
        if (whoAmI === 'guest') {
            res.cookies.delete('tmdb_session');
        } else {
            res.cookies.delete('guest_session');
        }
        return res;
    }

    const loggedIn = Boolean(tmdb || guest);

    // дозвіл гостю заходити на /auth щоб нажати Login via TMDB
    if (pathname.startsWith('/auth')) {
        const isGuestActive = Boolean(guest) && (whoAmI === 'guest' || !tmdb);
        if (!loggedIn || isGuestActive) return NextResponse.next(); // гість або незалоген
        return NextResponse.redirect(new URL('/', req.url));        // залоген — на хоум
    }

    // головна сторінка доступ тільки user або guest
    if (pathname === '/') {
        return loggedIn ? NextResponse.next() : NextResponse.redirect(new URL('/auth', req.url));
    }

    // незалоген — усе крім /auth нема дозволу
    if (!loggedIn) {
        return NextResponse.redirect(new URL('/auth', req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next|api|.*\\..*).*)'],
};
