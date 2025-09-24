'use client';

import React, { useEffect, useState, useTransition, useMemo } from 'react';
import { rateMovieAction } from '@/server_actions/rateMovie';

type StarRatingProps = {
    movieId: number;
    tmdbRating: number;              // середній рейтинг TMDb
    userRating: number | null;       // локальна (кука післе кліку)
    existingAccountRating: number | null; // рейтинг з TMDb account_states
    brandColor?: string;             // колір зірок, коли оцінено
};

const MAX_STARS = 10;

export default function StarRating({
                                       movieId,
                                       tmdbRating,
                                       userRating,
                                       existingAccountRating,
                                       brandColor = '#6366f1',
                                   }: StarRatingProps) {
    const [rating, setRating] = useState<number | null>(userRating ?? existingAccountRating ?? null);
    const [hovered, setHovered] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        setRating(userRating ?? existingAccountRating ?? null);
    }, [userRating, existingAccountRating]);

    const sendRating = (value: number) => {
        setError(null);
        startTransition(async () => {
            const res = await rateMovieAction({ movieId, rating: value });
            if (!res.success) {
                setError(res.error || 'Movie rating error');
                return;
            }
            setRating(value);
        });
    };

    const handleClick = (star: number) => {
        if (isPending) return;
        sendRating(star);
    };

    // зірки показують тільки середній рейтинг або ховер
    const starsToDisplay = hovered ?? tmdbRating;

    // якщо є оцінка, то вмикається брендовий колір
    const hasUserRated = (rating ?? existingAccountRating) != null;

    const stars = useMemo(() => Array.from({ length: MAX_STARS }, (_, i) => i + 1), []);

    return (
        <div style={{ userSelect: 'none' }}>
            <div style={{ marginTop: 4, marginBottom: 6 }}>
                <p style={{ margin: 0 }}>
                    <strong>Average rating:</strong> {tmdbRating} / {MAX_STARS}
                </p>
            </div>

            <div
                role="group"
                aria-label="Rate this movie"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap'
                }}
            >
                <div style={{ display: 'inline-flex' }}>
                    {stars.map((starValue) => {
                        const isFilled = starValue <= starsToDisplay;

                        const GOLD = '#f5a623';
                        const GRAY = '#ccc';
                        const fill = isFilled ? (hasUserRated ? brandColor : GOLD) : GRAY;
                        const stroke = hasUserRated ? brandColor : 'transparent';
                        const filter = hasUserRated && isFilled ? 'drop-shadow(0 0 4px rgba(99,102,241,0.55))' : 'none';

                        return (
                            <button
                                key={starValue}
                                type="button"
                                onMouseEnter={() => !isPending && setHovered(starValue)}
                                onMouseLeave={() => !isPending && setHovered(null)}
                                onFocus={() => !isPending && setHovered(starValue)}
                                onBlur={() => !isPending && setHovered(null)}
                                onClick={() => handleClick(starValue)}
                                aria-label={`${starValue} star`}
                                title={`Rate the film ${starValue}`}
                                disabled={isPending}
                                style={{
                                    cursor: isPending ? 'not-allowed' : 'pointer',
                                    background: 'transparent',
                                    border: 'none',
                                    padding: 0,
                                    marginRight: 4,
                                    lineHeight: 0,
                                    outline: 'none'
                                }}
                            >
                                <svg
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    focusable="false"
                                    style={{ display: 'block', transition: 'opacity 0.2s', filter }}
                                >
                                    <path
                                        d="M12 2l2.9 6.26 6.9.6-5.23 4.54 1.63 6.78L12 16.9 5.8 20.18 7.43 13.4 2.2 8.86l6.9-.6L12 2z"
                                        fill={fill}
                                        stroke={stroke}
                                        strokeWidth={hasUserRated ? 0.6 : 0}
                                    />
                                </svg>
                            </button>
                        );
                    })}
                </div>

                {/* бейдж з оцінкою */}
                {(rating ?? existingAccountRating) != null && (
                    <span
                        title="Your existing TMDb rating"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '4px 12px',
                            borderRadius: 9999,
                            fontSize: 14,
                            fontWeight: 600,
                            background: brandColor,
                            color: '#fff',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                        }}
                    >
            You have rated the film: <strong>{rating ?? existingAccountRating}</strong> / {MAX_STARS}
          </span>
                )}
            </div>

            {isPending && <div style={{ marginTop: 4 }}>Saving...</div>}
            {error && <div style={{ color: 'red', marginTop: 4 }}>{error}</div>}
        </div>
    );
}
