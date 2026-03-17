import { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';

export default function WaveformVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // TODO: remove mock functionality - replace with actual EEG data visualization
    const drawWaveform = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = 'hsl(215, 18%, 88%)';
      ctx.lineWidth = 0.5;
      
      for (let i = 0; i < width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      
      for (let i = 0; i < height; i += 30) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // Draw multiple channels of EEG data
      const channels = [
        { name: 'Channel 1', color: 'hsl(203, 89%, 53%)', amplitude: 25 },
        { name: 'Channel 2', color: 'hsl(174, 62%, 47%)', amplitude: 20 },
        { name: 'Channel 3', color: 'hsl(142, 76%, 36%)', amplitude: 30 },
      ];

      channels.forEach((channel, idx) => {
        const baseY = (height / 4) * (idx + 0.5);
        ctx.strokeStyle = channel.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
          const frequency = 0.02 + idx * 0.005;
          const noise = (Math.random() - 0.5) * 5;
          const y = baseY + 
            Math.sin(x * frequency) * channel.amplitude +
            Math.sin(x * frequency * 2.5) * (channel.amplitude * 0.3) +
            noise;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Channel label
        ctx.fillStyle = 'hsl(215, 20%, 15%)';
        ctx.font = '12px Inter';
        ctx.fillText(channel.name, 10, baseY - 35);
      });
    };

    drawWaveform();
  }, []);

  return (
    <Card className="p-6 backdrop-blur-sm bg-card/60 border-card-border">
      <h3 className="font-heading font-semibold text-lg mb-4" data-testid="text-waveform-title">
        EEG Waveform Analysis
      </h3>
      <div className="bg-background/60 rounded-lg p-4 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={800}
          height={300}
          className="w-full h-auto"
          data-testid="canvas-waveform"
        />
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        Multi-channel EEG signal visualization showing brainwave patterns across different electrode positions
      </p>
    </Card>
  );
}
