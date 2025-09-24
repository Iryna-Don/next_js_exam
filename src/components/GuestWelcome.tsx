import styles from "@/css_modules/components_css_modules/GuestWelcome.module.css";

export default function GuestWelcome() {
    return (
        <div className={styles.guestBox}>
            <h1 className={styles.title}>Welcome, Guest 👋</h1>
            <h2 className={styles.lead}>
                We’re happy to see you here! Please click the <strong>Login</strong> icon in the
                top-right corner to register. After you sign up, this page will unlock your personalized
                content 🙂
            </h2>
        </div>
    );
}
