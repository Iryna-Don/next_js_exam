import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fetchMovieDetails } from "@/services/tmdb.service";

type RouteParams = { id: string };

type LayoutProps = {
    children: ReactNode;
};

export async function generateMetadata(
    { params }: { params: Promise<RouteParams> }
): Promise<Metadata> {
    const { id } = await params;
    const movieId = Number(id);
    const movie = await fetchMovieDetails(movieId);

    return {
        title: movie.title ?? `Movie ${movieId}`,
        description: movie.overview ?? `Details about movie ${movieId}`,
    };
}

export default function MovieLayout({ children }: LayoutProps) {
    return <div>{children}</div>;
}
