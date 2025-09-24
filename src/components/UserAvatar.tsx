import { cookies } from 'next/headers';
import UserAvatarClient from './UserAvatarClient';
import type { ITmdbAccountFull } from '@/models/user/ITmdbAccountFull';
import {getTmdbAccount} from "@/services/tmdb.service";

export default async function UserAvatar() {
    const cookieStore = await cookies();
    const tmdbSession = cookieStore.get('tmdb_session')?.value ?? null;
    const guestSession = cookieStore.get('guest_session')?.value ?? null;

    if (!tmdbSession && !guestSession) return null;

    const sessionType: 'guest' | 'user' = tmdbSession ? 'user' : 'guest';

    let displayName: string | undefined;

    if (sessionType === 'user') {
        try {
            const account: ITmdbAccountFull = await getTmdbAccount(tmdbSession!);
            //  беремо повне ім'я, якщо немає - username
            displayName = account?.name || account?.username || undefined;
        } catch {
        }
    }

    return (
        <UserAvatarClient
            sessionType={sessionType}
            displayName={displayName}
        />
    );
}
