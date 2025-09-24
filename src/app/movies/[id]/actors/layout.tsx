import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fetchMovieWithCredits } from "@/services/tmdb.service";

type RouteParams = { id: string };

type LayoutProps = {
    children: ReactNode;
};

export async function generateMetadata(
    { params }: { params: Promise<RouteParams> }
): Promise<Metadata> {
    const { id } = await params;
    try {
        const movie = await fetchMovieWithCredits(id, { fresh: true });

        return {
            title: movie?.title ? `Cast of ${movie.title}` : `Cast of movie ${id}`,
            description: movie?.title
                ? `Cast of ${movie.title}`
                : `Actors and characters of movie ${id}`,
        };
    } catch {
        return {
            title: `Cast of movie ${id}`,
            description: `Actors and characters of movie ${id}`,
        };
    }
}

export default function ActorsLayout({ children }: LayoutProps) {
    return <>{children}</>;
}
