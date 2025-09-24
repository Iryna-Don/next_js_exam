'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAsGuest, startTMDBAuth } from '@/server_actions/authActions';
import styles from '@/css_modules/pages_css_modules/AuthPage.module.css';

export default function AuthPage() {
    const router = useRouter();
    const [isGuestLoading, setGuestLoading] = useState(false);
    const [isTmdbLoading, setTmdbLoading] = useState(false);

    const handleGuestLogin = async () => {
        try {
            setGuestLoading(true);
            await loginAsGuest();              // server action: создаёт guest_session + whoAmI=guest
            router.replace('/movies');
        } catch {
            alert('Failed to start guest session');
        } finally {
            setGuestLoading(false);
        }
    };

    const handleTMDBLogin = async () => {
        try {
            setTmdbLoading(true);
            const res = await startTMDBAuth(); // server action: чистит куки, создаёт tmdb_request_token
            if (res?.success && res.request_token) {
                const origin =
                    typeof window !== 'undefined'
                        ? window.location.origin
                        : (process.env.NEXT_PUBLIC_APP_URL ?? '');
                const redirectTo = `${origin}/callback`;
                window.location.href =
                    `https://www.themoviedb.org/authenticate/${res.request_token}` +
                    `?redirect_to=${encodeURIComponent(redirectTo)}`;
            } else {
                alert(res?.status_message ?? 'Failed to log in via TMDB');
            }
        } finally {
            setTmdbLoading(false);
        }
    };

    return (
        <div className={styles.authContainer}>
            <h1 className={styles.heading}>Login to the application</h1>
            <div className={styles.buttonGroup}>
                <button onClick={handleGuestLogin} disabled={isGuestLoading || isTmdbLoading}>
                    {isGuestLoading ? 'Starting…' : 'Login as a guest'}
                </button>
                <button onClick={handleTMDBLogin} disabled={isGuestLoading || isTmdbLoading}>
                    {isTmdbLoading ? 'Redirecting…' : 'Login via TMDB'}
                </button>
            </div>
        </div>
    );
}
