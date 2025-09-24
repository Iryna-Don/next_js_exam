import './globals.css';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { getSessionState } from '@/services/auth';
import Header from "@/components/Header";
import React from "react";

export const metadata: Metadata = {
    title: 'Home',
    description: 'Movie search app with TMDB integration',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const { loggedIn } = getSessionState((name) => cookieStore.get(name)?.value);

    return (
        <html lang="en">
        <body>
        {loggedIn && (
            <>
                <Header />
            </>
        )}
        {children}
        </body>
        </html>
    );
}
