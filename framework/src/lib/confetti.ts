const COLORS = ['#008F00', '#941100', '#FF9300', '#FFB400', '#9D7A71'];

export function launchConfetti(count = 80): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.setAttribute('aria-hidden', 'true');
    Object.assign(piece.style, {
      position: 'fixed',
      top: '-20px',
      left: `${Math.random() * 100}vw`,
      width: '8px',
      height: '14px',
      background: COLORS[i % COLORS.length] ?? '#FF9300',
      pointerEvents: 'none',
      zIndex: '1000',
    });
    document.body.append(piece);

    const fall = piece.animate(
      [
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        {
          transform: `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 720}deg)`,
          opacity: 0.8,
        },
      ],
      { duration: 1800 + Math.random() * 1400, easing: 'ease-in' },
    );
    fall.onfinish = () => {
      piece.remove();
    };
  }
}
