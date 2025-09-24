export default function GuestIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" aria-label="Guest avatar">
            <circle cx="12" cy="7" r="3" fill="currentColor">
                <animate
                    attributeName="r"
                    values="3;3.6;3"
                    dur="1.8s"
                    repeatCount="indefinite"
                />
            </circle>
            <path d="M6 22v-4a6 6 0 0 1 12 0v4H6z" fill="currentColor" />
        </svg>
    );
}
