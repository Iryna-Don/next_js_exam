'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';
import styles from '@/css_modules/components_css_modules/SearchForm.module.css';

export default function SearchForm({ defaultQuery }: { defaultQuery: string }) {
    const router = useRouter();
    const params = useSearchParams();
    const [query, setQuery] = useState(defaultQuery);

    const makeUrl = useMemo(() => {
        return (updates: Record<string, string | number | null | undefined>) => {
            const p = new URLSearchParams(Array.from(params.entries()));
            Object.entries(updates).forEach(([k, v]) => {
                if (v === null || v === undefined || v === '') p.delete(k);
                else p.set(k, String(v));
            });
            const qs = p.toString();
            return qs ? `/movies?${qs}` : '/movies';
        };
    }, [params]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (!trimmed) {
            router.push(makeUrl({ query: null, page: null }));
            return;
        }
        router.push(makeUrl({ query: trimmed, page: null }));
    };

    const handleReset = () => {
        setQuery('');
        router.push(makeUrl({ query: null, page: null }));
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <input
                value={query}
                onChange={(e) => {
                    const v = e.target.value;
                    setQuery(v);
                    if (v.trim() === '' && params.get('query')) {
                        router.push(makeUrl({ query: null, page: null }));
                    }
                }}
                placeholder="Search movie..."
                className={styles.input}
            />
            <button type="submit" className={styles.button}>Search</button>
            {(params.get('query') ?? '') && (
                <button
                    type="button"
                    onClick={handleReset}
                    className={styles.button}
                >
                    Reset
                </button>
            )}
        </form>
    );
}
