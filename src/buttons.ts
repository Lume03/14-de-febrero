import { startMusic } from './music';
import { spawnCelebrationHearts } from './hearts';
import { launchConfetti } from './confetti';

const NO_MESSAGES: string[] = [
    '¿Segura? 🥺',
    'Piénsalo bien... 💭',
    '¿De verdad? 😢',
    'No puedes decir no 😤',
    '¡Dale que sí! 🙏',
    'Vamos... 💘',
    'Último intento... 🥹',
    '¡Mira el botón de Sí! 👀',
    'Ya no puedes escapar 💖',
    '¡Sí y ya! 🫶',
];

let yesScale = 1;
let noClickCount = 0;

/**
 * Sets up the Sí / No button interactions.
 */
export function setupButtons(): void {
    const btnYes = document.getElementById('btnYes') as HTMLButtonElement | null;
    const btnNo = document.getElementById('btnNo') as HTMLButtonElement | null;
    const mainContent = document.getElementById('mainContent') as HTMLElement | null;
    const musicBtn = document.getElementById('musicBtn') as HTMLElement | null;
    const celebrationScreen = document.getElementById('celebrationScreen') as HTMLElement | null;

    if (!btnYes || !btnNo || !mainContent || !celebrationScreen) return;

    // ---- NO BUTTON ----
    btnNo.addEventListener('click', () => {
        noClickCount++;

        // Grow the YES button
        yesScale += 0.25;
        btnYes.style.transform = `scale(${yesScale})`;
        btnYes.style.zIndex = '10';

        // Shrink the NO button
        const noScale = Math.max(0.45, 1 - noClickCount * 0.08);
        btnNo.style.transform = `scale(${noScale})`;

        // Change NO button text
        const msgIndex = Math.min(noClickCount - 1, NO_MESSAGES.length - 1);
        btnNo.textContent = NO_MESSAGES[msgIndex];

        // Pulse animation on YES
        btnYes.classList.remove('grow-pulse');
        void btnYes.offsetWidth; // force reflow to restart animation
        btnYes.classList.add('grow-pulse');

        // Intensify YES button glow
        const glowRadius = 20 + noClickCount * 4;
        const glowAlpha = Math.min(0.7, 0.4 + noClickCount * 0.05);
        btnYes.style.boxShadow = `0 ${6 + noClickCount * 2}px ${glowRadius}px rgba(233, 30, 99, ${glowAlpha})`;
    });

    // ---- YES BUTTON ----
    btnYes.addEventListener('click', () => {
        // Start music
        startMusic();

        // Hide main content & music button
        mainContent.style.display = 'none';
        if (musicBtn) musicBtn.style.display = 'none';

        // Show celebration
        celebrationScreen.classList.add('active');

        // Launch effects
        launchConfetti();
        spawnCelebrationHearts();
    });
}
