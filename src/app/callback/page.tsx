'use client';

import {useEffect} from 'react';
import {createTMDBSession} from '@/server_actions/authActions';
import {useRouter, useSearchParams} from 'next/navigation';
import styles from '@/css_modules/pages_css_modules/AuthCallbackPage.module.css'

export default function AuthCallbackPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    useEffect(() => {
        const request_token = searchParams.get('request_token');
        const approved = searchParams.get('approved');

        const handleAuth = async () => {
            if (approved !== 'true' || !request_token) {
                router.replace('/');
                return;
            }

            const response = await createTMDBSession(request_token);

            if (response.success) {
                router.replace('/movies');
            } else {
                router.replace('/');
            }
        };

        handleAuth().catch(console.error);
    }, [router, searchParams]);

    return <div className={styles.loaderWrapper}>
        <div className={styles.multiSpinner}>
            <div className={styles.square1}></div>
            <div className={styles.square2}></div>
            <div className={styles.square3}></div>
        </div>
    </div>


}
