"use client";

import {logout} from "@/server_actions/authActions";
import {useRouter} from "next/navigation";
import styles from "@/css_modules/components_css_modules/UserAvatar.module.css";
import GuestIcon from "@/components/GuestIcon";
import {getInitials} from "@/services/getInitials";

export default function UserAvatarClient({
                                             sessionType,
                                             displayName,
                                         }: {
    sessionType: "guest" | "user";
    displayName?: string;
}) {
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.refresh();
    };

    const isGuest = sessionType === "guest";

    return (
        <div className={styles.avatarWrapper}>
            <div
                className={styles.avatar}
                title={isGuest ? "Guest" : (displayName || "User")}
            >
                {isGuest ? <GuestIcon/> : getInitials(displayName || "User")}
            </div>

            <div className={styles.menu}>
                <button
                    onClick={isGuest ? () => router.push("/auth") : handleLogout}
                    className={styles.menuBtn}
                >
                    {isGuest ? "Login" : "Logout"}
                </button>
            </div>
        </div>
    );
}
