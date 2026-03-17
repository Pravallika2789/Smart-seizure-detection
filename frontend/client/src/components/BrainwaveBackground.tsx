import { useEffect, useRef } from 'react';

export default function BrainwaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const waves: Array<{
      amplitude: number;
      frequency: number;
      phase: number;
      speed: number;
      color: string;
      opacity: number;
    }> = [
      { amplitude: 30, frequency: 0.02, phase: 0, speed: 0.02, color: '203, 89%, 53%', opacity: 0.15 },
      { amplitude: 40, frequency: 0.015, phase: Math.PI / 2, speed: 0.015, color: '174, 62%, 47%', opacity: 0.12 },
      { amplitude: 25, frequency: 0.025, phase: Math.PI, speed: 0.025, color: '142, 76%, 36%', opacity: 0.1 },
      { amplitude: 35, frequency: 0.018, phase: Math.PI * 1.5, speed: 0.018, color: '203, 89%, 53%', opacity: 0.08 },
    ];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        for (let x = 0; x < canvas.width; x++) {
          const y = canvas.height / 2 + 
            Math.sin(x * wave.frequency + wave.phase) * wave.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = `hsla(${wave.color}, ${wave.opacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        wave.phase += wave.speed;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      data-testid="canvas-brainwave-background"
    />
  );
}
