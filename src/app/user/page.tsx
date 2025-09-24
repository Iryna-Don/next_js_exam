import styles from "@/css_modules/pages_css_modules/UserInfoPage.module.css";
import { logout } from "@/server_actions/authActions";

import {
    getTmdbAccount,
    getRated,
} from "@/services/tmdb.service";

import type { ITmdbAccountFull } from "@/models/user/ITmdbAccountFull";
import type { ITmdbMovie } from "@/models/user/ITmdbMovie";
import GuestWelcome from "@/components/GuestWelcome";
import MovieGrid from "@/components/MovieGrid";
import { getActiveIdentity } from "@/services/identity";
import Image from "next/image";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const UserInfoPage = async () => {
    const me = await getActiveIdentity();

    // неавторизований
    if (me.kind === "none") {
        return (
            <div className={styles.wrap}>
                <header className={styles.header}>
                    <div className={styles.userBlock}>
                        <h1 className={styles.title}>User profile</h1>
                        <h2 className={styles.subTitle}>You are not logged in</h2>
                    </div>
                </header>

                <section className={styles.section}>
                    <p>Please log in to see your profile.</p>
                </section>
            </div>
        );
    }

    //  guest
    if (me.kind === "guest") {
        return (
            <div className={styles.wrap}>
                <GuestWelcome />
            </div>
        );
    }

    // user with TMDb session
    const tmdbSessionId = me.sessionId;

    let account: ITmdbAccountFull | null = null;
    let rated: ITmdbMovie[] = [];
    let tmdbError: string | null = null;

    try {
        account = await getTmdbAccount(tmdbSessionId);
        const rt = await getRated(account.id, tmdbSessionId);
        rated = rt?.results ?? [];
    } catch (e) {
        tmdbError = e instanceof Error ? e.message : "Failed to load TMDb data.";
    }

    return (
        <div className={styles.wrap}>
            <header className={styles.header}>
                <div className={styles.userBlock}>
                    <h1 className={styles.title}>User profile</h1>
                    <h2 className={styles.subTitle}>You are logged in to the app</h2>
                </div>
                <form action={logout}>
                    <button className={styles.logoutBtn} type="submit">Logout</button>
                </form>
            </header>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>App session</h2>
                <div className={styles.kv}>
                    <div><strong>Status:</strong> Authorized</div>
                    <div><strong>Mode:</strong> Registered user</div>
                </div>
            </section>

            {tmdbError ? (
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>TMDb</h2>
                    <p className={styles.error}>Error loading TMDb data: {tmdbError}</p>
                </section>
            ) : (
                <>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>TMDb Account</h2>
                        {account ? (
                            <div className={styles.accountBox}>
                                <div className={styles.avatarWrap}>
                                    {account.avatar?.tmdb?.avatar_path ? (
                                        <Image
                                            src={`https://image.tmdb.org/t/p/w185${account.avatar.tmdb.avatar_path}`}
                                            alt={account.username}
                                            width={50}
                                            height={50}
                                            className={styles.avatar}
                                        />
                                    ) : (
                                        <div className={styles.avatarStub}>
                                            {account.username?.slice(0, 1)?.toUpperCase() ?? "U"}
                                        </div>
                                    )}
                                </div>
                                <div className={styles.accountInfo}>
                                    <div><strong>Username:</strong> {account.username}</div>
                                    <div><strong>Name:</strong> {account.name || "—"}</div>
                                    <div><strong>Adult content:</strong> {account.include_adult ? "Yes" : "No"}</div>
                                    <div><strong>Account ID:</strong> {account.id}</div>
                                </div>
                            </div>
                        ) : (
                            <p>Loading…</p>
                        )}
                    </section>

                    <MovieGrid title="Your last rated movies" items={rated} />
                </>
            )}
        </div>
    );
};

export default UserInfoPage;
