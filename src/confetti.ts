interface ConfettiPiece {
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    shape: 'rect' | 'circle' | 'heart';
    rotation: number;
    rotSpeed: number;
    vx: number;
    vy: number;
    opacity: number;
}

const COLORS: string[] = [
    '#e91e63', '#f06292', '#f48fb1', '#fce4ec',
    '#ff5252', '#ff1744', '#d50000',
    '#ffcdd2', '#ef9a9a', '#ffffff',
    '#ff80ab', '#ff4081', '#c51162',
];

const SHAPES: ConfettiPiece['shape'][] = ['rect', 'circle', 'heart'];
const PIECE_COUNT = 180;
const MAX_FRAMES = 400;

/**
 * Launches a confetti animation on the canvas.
 * Re-launches itself every ~4.5s for continuous celebration.
 */
export function launchConfetti(): void {
    const canvas = document.getElementById('confettiCanvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces: ConfettiPiece[] = [];

    for (let i = 0; i < PIECE_COUNT; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 4,
            h: Math.random() * 6 + 3,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 3 + 2,
            opacity: 1,
        });
    }

    let frame = 0;

    function animate(): void {
        if (frame > MAX_FRAMES) return;
        frame++;

        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

        for (const p of pieces) {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotSpeed;
            p.vy += 0.04; // gravity

            if (frame > MAX_FRAMES - 80) {
                p.opacity = Math.max(0, p.opacity - 0.015);
            }

            ctx!.save();
            ctx!.translate(p.x, p.y);
            ctx!.rotate((p.rotation * Math.PI) / 180);
            ctx!.globalAlpha = p.opacity;
            ctx!.fillStyle = p.color;

            if (p.shape === 'rect') {
                ctx!.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            } else if (p.shape === 'circle') {
                ctx!.beginPath();
                ctx!.arc(0, 0, p.w / 2, 0, Math.PI * 2);
                ctx!.fill();
            } else {
                drawHeart(ctx!, 0, 0, p.w * 0.8);
            }

            ctx!.restore();
        }

        requestAnimationFrame(animate);
    }

    animate();

    // Re-launch for continuous effect
    setTimeout(() => launchConfetti(), 4500);
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number): void {
    const s = size;
    ctx.beginPath();
    ctx.moveTo(cx, cy + s / 4);
    ctx.bezierCurveTo(cx, cy, cx - s / 2, cy, cx - s / 2, cy + s / 4);
    ctx.bezierCurveTo(cx - s / 2, cy + s / 2, cx, cy + s * 0.7, cx, cy + s);
    ctx.bezierCurveTo(cx, cy + s * 0.7, cx + s / 2, cy + s / 2, cx + s / 2, cy + s / 4);
    ctx.bezierCurveTo(cx + s / 2, cy, cx, cy, cx, cy + s / 4);
    ctx.fill();
}

// Handle window resize
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas') as HTMLCanvasElement | null;
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
