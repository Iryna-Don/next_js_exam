import Image from "next/image";
import styles from "@/css_modules/components_css_modules/PosterPreview.module.css";
import { tmdbImageUrl } from "@/services/tmdb.service"

export type TMDBSize = "w185" | "w342" | "w500" | "w780" | "original"; // тільки ці можливі

type PosterPreviewProps = {
    posterPath?: string | null;
    title: string;
    width?: number;
    height?: number;
    tmdbSize?: TMDBSize;
    className?: string;
    fallbackClassName?: string;
    radius?: number;
    priority?: boolean;
    altSuffix?: string;
};

export default function PosterPreview({
                                          posterPath,
                                          title,
                                          width = 500,
                                          height = 750, // дефолт 2:3
                                          tmdbSize = "w500",
                                          className = "",
                                          fallbackClassName = "",
                                          radius,
                                          priority = false,
                                          altSuffix = "poster",
                                      }: PosterPreviewProps) {
    const borderRadius = radius !== undefined ? radius : 12;

    if (posterPath) {
        const src = tmdbImageUrl(posterPath, tmdbSize);
        return (
            <Image
                width={width}
                height={height}
                src={src}
                alt={`${title} ${altSuffix}`.trim()}
                className={`${styles.poster} ${className}`}
                style={{ borderRadius }}
                priority={priority}
            />
        );
    }

    return (
        <div
            className={`${styles.fallback} ${fallbackClassName}`}
            style={{ borderRadius }}
            aria-label="No poster"
        >
            No Poster
        </div>
    );
}
