'use client';

import styles from '@/css_modules/components_css_modules/GenreButton.module.css';

interface GenreButtonProps {
    id?: number;   // може бути undefined для кнопки "All"
    name: string;   // назва жанру
    isActive?: boolean;       // підсвітка активного жанру
    onClick?: (id?: number) => void; // слухач кліку
    asLabel?: boolean;        // якщо true — працює як бейдж без onClick
}

export default function GenreButton({
                                        id,
                                        name,
                                        isActive = false,
                                        onClick,
                                        asLabel = false,
                                    }: GenreButtonProps) {
    const className = `${styles.btn} ${isActive ? styles.active : ''}`;

    if (asLabel) {
        return <span className={className}>{name}</span>;
    }

    return (
        <button
            onClick={() => onClick?.(id)}
            className={className}
            role="tab"
            aria-selected={isActive}
        >
            {name}
        </button>
    );
}
