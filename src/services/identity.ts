'use server';
import { cookies } from 'next/headers';

export type Identity =
    | { kind: 'user'; sessionId: string }
    | { kind: 'guest'; guestSessionId: string }
    | { kind: 'none' };

export async function getActiveIdentity(): Promise<Identity> {
    const c = await cookies();
    const whoAmI = c.get('whoAmI')?.value as 'user' | 'guest' | undefined;

    const user = c.get('tmdb_session')?.value?.trim() || null;

    const guestRaw = c.get('guest_session')?.value || null;
    let guest: string | null = null;
    if (guestRaw) {
        try { guest = (JSON.parse(guestRaw) as { guest_session_id?: string }).guest_session_id || null; } catch {}
    }

    // Явный выбор личности решает:
    if (whoAmI === 'guest' && guest) return { kind: 'guest', guestSessionId: guest };
    if (whoAmI === 'user'  && user)  return { kind: 'user',  sessionId: user  };

    // Без whoAmI — не смешиваем:
    if (user && !guest)  return { kind: 'user',  sessionId: user  };
    if (guest && !user)  return { kind: 'guest', guestSessionId: guest };
    if (user && guest)   return { kind: 'user',  sessionId: user  }; // дефолт

    return { kind: 'none' };
}
