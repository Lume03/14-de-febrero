const HEART_SYMBOLS: string[] = ['❤️', '💕', '💗', '💖', '💓', '💞', '🩷'];
const HEART_COUNT = 22;

/**
 * Creates the initial floating hearts background animation.
 */
export function createFloatingHearts(): void {
    const container = document.getElementById('heartsBg');
    if (!container) return;

    for (let i = 0; i < HEART_COUNT; i++) {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 18 + 14}px`;
        heart.style.animationDuration = `${Math.random() * 8 + 7}s`;
        heart.style.animationDelay = `${Math.random() * 12}s`;
        container.appendChild(heart);
    }
}

/**
 * Spawns continuous celebration hearts (bigger, faster, more frequent).
 * Called when the user clicks "Sí".
 */
export function spawnCelebrationHearts(): void {
    const container = document.getElementById('heartsBg');
    if (!container) return;

    // Bring hearts above the celebration screen
    container.style.zIndex = '215';

    const interval = setInterval(() => {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${Math.random() * 26 + 18}px`;
        heart.style.animationDuration = `${Math.random() * 5 + 4}s`;
        heart.style.animationDelay = '0s';
        heart.style.opacity = '0.75';
        container.appendChild(heart);

        // Clean up after animation ends
        setTimeout(() => heart.remove(), 10000);
    }, 280);

    // Store interval ID on window in case cleanup is needed
    (window as any).__celebrationInterval = interval;
}
