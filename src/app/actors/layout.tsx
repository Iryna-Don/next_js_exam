import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
    title: 'Actors',
    description: 'Actors section of the app',
};

export default function ActorsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
