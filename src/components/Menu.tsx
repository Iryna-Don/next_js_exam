'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from '@/css_modules/components_css_modules/Menu.module.css';

export function useActive(href: string) {
    const pathname = usePathname();
    return pathname === href;
}

const Menu = () => {
    const isHome = useActive('/');
    const isMovies = useActive('/movies');
    const isUser = useActive('/user');
    const isActors = useActive('/actors');

    return (
        <nav className={styles.menu}>
            <Link href="/" className={`${styles.link} ${isHome ? styles.active : ''}`}>
                Home
            </Link>
            <Link href="/movies" className={`${styles.link} ${isMovies ? styles.active : ''}`}>
                Movies
            </Link>
            <Link href="/actors" className={`${styles.link} ${isActors ? styles.active : ''}`}>
                Actors
            </Link>
            <Link href="/user" className={`${styles.link} ${isUser ? styles.active : ''}`}>
                User
            </Link>
        </nav>
    );
};

export default Menu;
