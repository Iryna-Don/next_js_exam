'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from '@/css_modules/components_css_modules/PaginationControls.module.css';

type PaginationControlsProps = {
    currentPage: number;
    totalPages: number;
    maxPagesToShow?: number;
};

export default function PaginationControls({
                                               currentPage,
                                               totalPages,
                                               maxPagesToShow = 10,
                                           }: PaginationControlsProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    if (totalPages <= 1) return null;

    const handlePageChange = (page: number) => {
        if (page < 1 || page > totalPages) return;

        const params = new URLSearchParams(searchParams);
        params.set('page', page.toString());
        router.push(`/movies?${params.toString()}`);
    };

    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;

    if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    return (
        <div className={styles.pagination}>
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={styles.button}
            >
                ◀
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`${styles.button} ${
                        page === currentPage ? styles.active : ''
                    }`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={styles.button}
            >
                ▶
            </button>

        </div>
    );
}
