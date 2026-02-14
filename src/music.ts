let musicPlaying = false;
let audioEl: HTMLAudioElement | null = null;
let btnEl: HTMLButtonElement | null = null;
let iconEl: HTMLElement | null = null;

/**
 * Sets up the music toggle button.
 */
export function setupMusic(): void {
    audioEl = document.getElementById('bgMusic') as HTMLAudioElement | null;
    btnEl = document.getElementById('musicBtn') as HTMLButtonElement | null;
    iconEl = document.getElementById('musicIcon') as HTMLElement | null;

    if (!audioEl || !btnEl || !iconEl) return;

    btnEl.addEventListener('click', toggleMusic);
}

function toggleMusic(): void {
    if (!audioEl || !btnEl || !iconEl) return;

    if (musicPlaying) {
        audioEl.pause();
        btnEl.classList.remove('playing');
        iconEl.textContent = '🎵';
    } else {
        audioEl.play().catch(() => {
            // Autoplay may be blocked — silent fail
        });
        btnEl.classList.add('playing');
        iconEl.textContent = '🔊';
    }
    musicPlaying = !musicPlaying;
}

/**
 * Starts the music programmatically (called on "Sí" click).
 */
export function startMusic(): void {
    if (musicPlaying) return;
    if (!audioEl || !btnEl || !iconEl) return;

    audioEl.play().catch(() => { });
    btnEl.classList.add('playing');
    iconEl.textContent = '🔊';
    musicPlaying = true;
}
