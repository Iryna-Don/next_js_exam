'use client';

import styles from '@/css_modules/components_css_modules/GenreButton.module.css';

interface GenreButtonProps {
    id?: number;
    name: string;
    isActive?: boolean;
    onClick?: (id?: number) => void;
    asLabel?: boolean;
}

export default function GenreButton({
                                        id,
                                        name,
                                        isActive = false,
                                        onClick,
                                        asLabel = false,
                                    }: GenreButtonProps) {
    const className = `
    ${styles.btn}
    ${isActive ? styles.active : ''}
    ${asLabel ? styles.label : ''}
  `.trim();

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
