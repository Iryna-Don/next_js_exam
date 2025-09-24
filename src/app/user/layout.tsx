import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "User info",
    description: "User information",
};

type LayoutProps = {
    children: ReactNode;
};

export default function ActorsLayout({ children }: LayoutProps) {
    return (<>{children}</>);
}
