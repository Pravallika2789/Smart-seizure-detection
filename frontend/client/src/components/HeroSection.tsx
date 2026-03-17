import { Brain, Activity, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-6xl mx-auto text-center z-10">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse-slow" />
            <Brain className="w-24 h-24 text-primary relative animate-float" strokeWidth={1.5} data-testid="icon-brain" />
          </div>
        </div>

        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-chart-3 bg-clip-text text-transparent" data-testid="text-hero-title">
          Smart Seizure Detection
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          AI-Powered EEG Analysis for Medical-Grade Predictions
        </p>

        <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Upload your EEG data in any format and receive instant, accurate seizure detection results with confidence scores powered by advanced machine learning.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-16">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 min-h-12"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 min-h-12 backdrop-blur-sm bg-background/50"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Activity, label: '10 File Formats', description: 'Multi-format support' },
            { icon: Brain, label: 'AI-Powered', description: 'Advanced ML models' },
            { icon: Shield, label: 'Medical-Grade', description: 'Reliable predictions' },
          ].map((feature, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-card/30 border border-white/10 rounded-lg p-6 hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <feature.icon className="w-10 h-10 text-primary mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="font-heading font-semibold text-lg mb-1">{feature.label}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
