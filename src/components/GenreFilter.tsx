'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import styles from '@/css_modules/components_css_modules/GenreFilter.module.css';
import GenreButton from './GenreButton';
import { IGenre } from '@/models/genres/IGenre';

export default function GenreFilter({
                                        genres,
                                        selectedGenre,
                                    }: {
    genres: IGenre[];
    selectedGenre?: number;
}) {
    const router = useRouter();
    const params = useSearchParams();

    const handleClick = (genreId?: number) => {
        const p = new URLSearchParams(Array.from(params.entries()));

        // жанр
        if (genreId) {
            p.set('genre', String(genreId));
        } else {
            p.delete('genre'); // кнопка All
        }

        // query тільки якщо він є в URL
        const currentQuery = params.get('query')?.trim() || '';
        if (currentQuery) p.set('query', currentQuery);
        else p.delete('query');

        // зкидує сторінку при зміні жанру
        p.delete('page');

        const qs = p.toString();
        router.push(qs ? `/movies?${qs}` : '/movies');
    };

    return (
        <div className={styles.genreButtons} role="tablist" aria-label="Genres">
    <GenreButton
        name="All"
    isActive={!selectedGenre}
    onClick={() => handleClick(undefined)}
    />
    {genres.map((g) => (
        <GenreButton
            key={g.id}
        id={g.id}
        name={g.name}
        isActive={selectedGenre === g.id}
        onClick={() => handleClick(g.id)}
        />
    ))}
    </div>
);
}
