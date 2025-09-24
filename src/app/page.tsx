import styles from '@/css_modules/components_css_modules/GuestWelcome.module.css';

export default function Home() {
    return (
        <div className={styles.guestBox}>
            <h1 className={styles.title}>Let your imagination fly! 🕊️</h1>
            <h2 className={styles.lead}>
                On this page, anything you can imagine can exist!
                Give freedom to your creativity and explore without limits 🌌
            </h2>
        </div>
    );
}
